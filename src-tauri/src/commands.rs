use tauri::{State, Window};
use std::sync::{Mutex, atomic::Ordering};
use crate::zume::{DrawState, ZoomInfo, Stroke};

pub struct AppState {
    pub draw:  Mutex<DrawState>,
    pub zoom:  Mutex<ZoomInfo>,
    pub is_visible: Mutex<bool>,
}

// ─── Magnification (fullscreen live zoom) ────────────────────────────────────

fn mag_set(level: f32, x: i32, y: i32) {
    use windows::Win32::UI::Magnification::{MagInitialize, MagSetFullscreenTransform};
    use crate::hooks::{ZOOM_LEVEL_MILLI, ZOOM_OFFSET_X, ZOOM_OFFSET_Y};
    ZOOM_LEVEL_MILLI.store((level * 1000.0) as i32, Ordering::Relaxed);
    ZOOM_OFFSET_X.store(x, Ordering::Relaxed);
    ZOOM_OFFSET_Y.store(y, Ordering::Relaxed);
    unsafe {
        let _ = MagInitialize();
        let _ = MagSetFullscreenTransform(level, x, y);
    }
}

fn mag_reset() {
    use crate::hooks::{ZOOM_HOOK_ACTIVE, ZOOM_LEVEL_MILLI, ZOOM_OFFSET_X, ZOOM_OFFSET_Y};
    ZOOM_HOOK_ACTIVE.store(false, Ordering::Relaxed);
    ZOOM_LEVEL_MILLI.store(1000, Ordering::Relaxed);
    ZOOM_OFFSET_X.store(0, Ordering::Relaxed);
    ZOOM_OFFSET_Y.store(0, Ordering::Relaxed);
    mag_set(1.0, 0, 0);
}

// ─── Zoom commands ────────────────────────────────────────────────────────────

#[tauri::command]
pub fn zoom_toggle(state: State<AppState>, window: Window) {
    let mut z = state.zoom.lock().unwrap();
    z.active = !z.active;
    if z.active {
        if z.level <= 1.0 { z.level = 2.0; }
        
        // Center on current mouse position
        use windows::Win32::UI::WindowsAndMessaging::*;
        use windows::Win32::Foundation::POINT;
        let mut pt = POINT::default();
        unsafe { 
            let _ = GetCursorPos(&mut pt);
            let w = GetSystemMetrics(SM_CXSCREEN);
            let h = GetSystemMetrics(SM_CYSCREEN);
            let vw = w as f32 / z.level;
            let vh = h as f32 / z.level;
            
            z.x = (pt.x as f32 - vw / 2.0).clamp(0.0, w as f32 - vw) as i32;
            z.y = (pt.y as f32 - vh / 2.0).clamp(0.0, h as f32 - vh) as i32;
        }

        mag_set(z.level, z.x, z.y);
        
        let d = state.draw.lock().unwrap();
        if d.is_drawing {
            // If already drawing, keep events active but disable panning
            let _ = window.set_ignore_cursor_events(false);
            crate::hooks::ZOOM_HOOK_ACTIVE.store(false, Ordering::Relaxed);
        } else {
            // Normal zoom mode: ignore events for panning
            let _ = window.set_ignore_cursor_events(true);
            crate::hooks::ZOOM_HOOK_ACTIVE.store(true, Ordering::Relaxed);
        }
    } else {
        crate::hooks::ZOOM_HOOK_ACTIVE.store(false, Ordering::Relaxed);
        mag_reset();
        
        let mut d = state.draw.lock().unwrap();
        if d.is_drawing {
            // Exiting zoom also exits drawing in this app's logic
            d.is_drawing = false;
            let _ = window.emit("draw-changed", d.clone());
        }
        // CRITICAL: Always return to ignore_cursor_events(true) when idle
        let _ = window.set_ignore_cursor_events(true);
    }
    let info = z.clone();
    drop(z);
    let _ = window.emit("zoom-changed", info);
}

#[tauri::command]
pub fn zoom_in(state: State<AppState>, window: Window) {
    let mut z = state.zoom.lock().unwrap();
    z.level = (z.level * 1.25).min(8.0);
    if z.active { mag_set(z.level, z.x, z.y); }
    let info = z.clone();
    drop(z);
    let _ = window.emit("zoom-changed", info);
}

#[tauri::command]
pub fn zoom_out(state: State<AppState>, window: Window) {
    let mut z = state.zoom.lock().unwrap();
    z.level = (z.level / 1.25).max(1.0);
    
    if z.active {
        mag_set(z.level, z.x, z.y);
        crate::hooks::ZOOM_LEVEL_MILLI.store((z.level * 1000.0) as i32, Ordering::Relaxed);
    }
    
    let info = z.clone();
    drop(z);
    let _ = window.emit("zoom-changed", info);
}

#[tauri::command]
pub fn zoom_pan(state: State<AppState>, dx: i32, dy: i32, window: Window) {
    let mut z = state.zoom.lock().unwrap();
    z.x = (z.x + dx).max(0);
    z.y = (z.y + dy).max(0);
    if z.active { mag_set(z.level, z.x, z.y); }
    let info = z.clone();
    drop(z);
    let _ = window.emit("zoom-changed", info);
}

// ─── Draw commands ────────────────────────────────────────────────────────────

#[tauri::command]
pub fn draw_toggle(state: State<AppState>, window: Window) {
    let mut d = state.draw.lock().unwrap();
    let is_vis = *state.is_visible.lock().unwrap();
    
    // If the app is hidden and the user presses the hotkey, always enter drawing mode
    let entering_draw = if !is_vis { true } else { !d.is_drawing };

    if entering_draw {
        let z = state.zoom.lock().unwrap();
        if z.active {
            // Entering draw while zoomed: disable panning hook so we can draw
            crate::hooks::ZOOM_HOOK_ACTIVE.store(false, Ordering::Relaxed);
        }
        let _ = window.set_ignore_cursor_events(false);
    } else {
        // Exiting draw mode
        let z = state.zoom.lock().unwrap();
        if z.active {
            // Return to panning mode if zoom is still active
            crate::hooks::ZOOM_HOOK_ACTIVE.store(true, Ordering::Relaxed);
        }
        // CRITICAL: Return to ignore_cursor_events(true) when not drawing
        let _ = window.set_ignore_cursor_events(true);
    }

    d.is_drawing = !d.is_drawing;
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn set_color(state: State<AppState>, color: String, highlight: bool, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.color = color;
    d.is_highlight = highlight;
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn set_highlight(state: State<AppState>, highlight: bool, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.is_highlight = highlight;
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn set_tool(state: State<AppState>, tool: String, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.tool = tool;
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn set_thickness(state: State<AppState>, delta: f64, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.thickness = (d.thickness + delta).clamp(1.0, 40.0);
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn set_background(state: State<AppState>, bg: String, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.background = bg;
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn undo_stroke(state: State<AppState>, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.strokes.pop();
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn erase_all(state: State<AppState>, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.strokes.clear();
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn add_stroke(state: State<AppState>, stroke: Stroke) {
    let mut d = state.draw.lock().unwrap();
    d.strokes.push(stroke);
}

#[tauri::command]
pub fn sync_strokes(state: State<AppState>, strokes: Vec<Stroke>, window: Window) {
    let mut d = state.draw.lock().unwrap();
    d.strokes = strokes;
    let ds = d.clone();
    drop(d);
    let _ = window.emit("draw-changed", ds);
}

#[tauri::command]
pub fn save_region(x: i32, y: i32, w: i32, h: i32) -> Result<String, String> {
    capture_and_save(Some((x, y, w, h)))
}

#[tauri::command]
pub fn save_screenshot() -> Result<String, String> {
    capture_and_save(None)
}

fn capture_and_save(region: Option<(i32, i32, i32, i32)>) -> Result<String, String> {
    use windows::Win32::Foundation::HWND;
    use windows::Win32::Graphics::Gdi::*;
    use windows::Win32::UI::WindowsAndMessaging::*;

    unsafe {
        let hdc = GetDC(HWND::default());
        let (rx, ry, rw, rh) = if let Some(r) = region {
            r
        } else {
            (0, 0, GetSystemMetrics(SM_CXSCREEN), GetSystemMetrics(SM_CYSCREEN))
        };
        
        if rw <= 0 || rh <= 0 { return Err("Invalid region size".to_string()); }

        let mdc = CreateCompatibleDC(hdc);
        let bmp = CreateCompatibleBitmap(hdc, rw, rh);
        SelectObject(mdc, HGDIOBJ(bmp.0));
        let _ = BitBlt(mdc, 0, 0, rw, rh, hdc, rx, ry, SRCCOPY);

        let mut bmi = BITMAPINFO {
            bmiHeader: BITMAPINFOHEADER {
                biSize:        std::mem::size_of::<BITMAPINFOHEADER>() as u32,
                biWidth:       rw,
                biHeight:      -rh,  // top-down
                biPlanes:      1,
                biBitCount:    32,
                biCompression: BI_RGB.0,
                ..Default::default()
            },
            ..Default::default()
        };
        let mut buf = vec![0u8; (rw * rh * 4) as usize];
        GetDIBits(mdc, bmp, 0, rh as u32, Some(buf.as_mut_ptr() as *mut _), &mut bmi, DIB_RGB_COLORS);

        for px in buf.chunks_exact_mut(4) { px.swap(0, 2); }

        let pictures = dirs_next::picture_dir()
            .map(|d| d.to_string_lossy().into_owned())
            .unwrap_or_else(|| "C:/Users/Public/Pictures".to_string());
        
        let target_dir = format!("{}/mis_capturas", pictures);
        let _ = std::fs::create_dir_all(&target_dir);

        let now = chrono::Local::now();
        let timestamp = now.format("%Y-%m-%d_%H-%M-%S").to_string();
        let name = if region.is_some() { "snip" } else { "zume" };
        let path = format!("{}/{}_{}.png", target_dir, name, timestamp);

        image::save_buffer(&path, &buf, rw as u32, rh as u32, image::ColorType::Rgba8)
            .map_err(|e| e.to_string())?;

        // Copy to clipboard
        if let Ok(mut cb) = arboard::Clipboard::new() {
            let img_data = arboard::ImageData {
                width: rw as usize,
                height: rh as usize,
                bytes: std::borrow::Cow::from(&buf),
            };
            let _ = cb.set_image(img_data);
        }

        DeleteObject(HGDIOBJ(bmp.0));
        let _ = DeleteDC(mdc);
        ReleaseDC(HWND::default(), hdc);
        Ok(path)
    }
}

#[tauri::command]
pub fn capture_region_base64(x: i32, y: i32, w: i32, h: i32) -> Result<String, String> {
    use windows::Win32::Foundation::HWND;
    use windows::Win32::Graphics::Gdi::*;
    

    unsafe {
        let hdc = GetDC(HWND::default());
        if w <= 0 || h <= 0 { return Err("Invalid region size".to_string()); }

        let mdc = CreateCompatibleDC(hdc);
        let bmp = CreateCompatibleBitmap(hdc, w, h);
        SelectObject(mdc, HGDIOBJ(bmp.0));
        let _ = BitBlt(mdc, 0, 0, w, h, hdc, x, y, SRCCOPY);

        let mut bmi = BITMAPINFO {
            bmiHeader: BITMAPINFOHEADER {
                biSize:        std::mem::size_of::<BITMAPINFOHEADER>() as u32,
                biWidth:       w,
                biHeight:      -h,  // top-down
                biPlanes:      1,
                biBitCount:    32,
                biCompression: BI_RGB.0,
                ..Default::default()
            },
            ..Default::default()
        };
        let mut buf = vec![0u8; (w * h * 4) as usize];
        GetDIBits(mdc, bmp, 0, h as u32, Some(buf.as_mut_ptr() as *mut _), &mut bmi, DIB_RGB_COLORS);

        for px in buf.chunks_exact_mut(4) { px.swap(0, 2); }

        DeleteObject(HGDIOBJ(bmp.0));
        let _ = DeleteDC(mdc);
        ReleaseDC(HWND::default(), hdc);

        let mut out_buf = Vec::new();
        let mut cursor = std::io::Cursor::new(&mut out_buf);
        let img = image::RgbaImage::from_raw(w as u32, h as u32, buf)
            .ok_or("Failed to create image")?;
        
        image::DynamicImage::ImageRgba8(img)
            .write_to(&mut cursor, image::ImageFormat::Png)
            .map_err(|e| e.to_string())?;

        let b64 = base64::encode(&out_buf);
        Ok(format!("data:image/png;base64,{}", b64))
    }
}

#[tauri::command]
pub fn save_video(bytes: Vec<u8>, extension: String) -> Result<String, String> {
    // 1. Determine the appropriate base directory based on file type
    let (base_dir, sub_folder) = if extension == "mp3" {
        (dirs_next::audio_dir(), "Zume Audios")
    } else {
        (dirs_next::video_dir(), "Zume Videos")
    };

    let dir = base_dir.unwrap_or_else(|| std::path::PathBuf::from("C:/Users/Public"));
    let target_dir = dir.join(sub_folder);
    
    // 2. Create the directory if it doesn't exist
    std::fs::create_dir_all(&target_dir).map_err(|e| e.to_string())?;
    
    // 3. Generate a clean filename with timestamp
    let now = chrono::Local::now();
    let timestamp = now.format("%Y-%m-%d_%H-%M-%S").to_string();
    let filename = if extension == "mp3" {
        format!("audio_{}.mp3", timestamp)
    } else {
        format!("grabacion_{}.{}", timestamp, extension)
    };
        
    let path = target_dir.join(filename);
    
    // 4. Save the file
    std::fs::write(&path, bytes).map_err(|e| e.to_string())?;
    
    Ok(path.to_string_lossy().into_owned())
}

#[tauri::command]
pub fn hide_sharing_bar() {
    #[cfg(target_os = "windows")]
    {
        use windows::Win32::UI::WindowsAndMessaging::*;
        use windows::Win32::Foundation::*;
        
        unsafe extern "system" fn enum_proc(hwnd: HWND, _: LPARAM) -> BOOL {
            let mut text: [u16; 512] = [0; 512];
            let len = GetWindowTextW(hwnd, &mut text);
            if len > 0 {
                let title = String::from_utf16_lossy(&text[..len as usize]);
                if title.contains("compartiendo") || title.contains("sharing your screen") {
                    let _ = ShowWindow(hwnd, SW_HIDE);
                }
            }
            true.into()
        }

        unsafe {
            let _ = EnumWindows(Some(enum_proc), LPARAM(0));
        }
    }
}

#[tauri::command]
pub fn read_clipboard_image() -> Result<Option<String>, String> {
    let mut clipboard = arboard::Clipboard::new().map_err(|e| e.to_string())?;
    match clipboard.get_image() {
        Ok(image) => {
            let mut buf = Vec::new();
            let mut cursor = std::io::Cursor::new(&mut buf);
            
            // Convert to PNG using image crate
            let img = image::RgbaImage::from_raw(
                image.width as u32,
                image.height as u32,
                image.bytes.into_owned(),
            ).ok_or("Failed to create image from raw bytes")?;
            
            image::DynamicImage::ImageRgba8(img)
                .write_to(&mut cursor, image::ImageFormat::Png)
                .map_err(|e| e.to_string())?;
            
            let b64 = base64::encode(&buf);
            Ok(Some(format!("data:image/png;base64,{}", b64)))
        }
        Err(_) => Ok(None),
    }
}

#[tauri::command]
pub fn update_invisible_tray(state: State<'_, AppState>, app_handle: tauri::AppHandle, is_visible: bool, lang: String) {
    *state.is_visible.lock().unwrap() = is_visible;
    let tray_handle = app_handle.tray_handle();
    let label = if lang == "en" {
        if is_visible { "Hide Content" } else { "Show Content" }
    } else {
        if is_visible { "Ocultar Contenido" } else { "Mostrar Contenido" }
    };
    let _ = tray_handle.get_item("invisible").set_title(label);
}

#[tauri::command]
pub fn update_tray_lang(app_handle: tauri::AppHandle, lang: String) {
    let tray_handle = app_handle.tray_handle();
    if lang == "en" {
        let _ = tray_handle.get_item("features").set_title("Features & Shortcuts");
        let _ = tray_handle.get_item("credits").set_title("Credits");
        let _ = tray_handle.get_item("quit").set_title("Quit");
    } else {
        let _ = tray_handle.get_item("features").set_title("Funciones y Atajos");
        let _ = tray_handle.get_item("credits").set_title("Créditos");
        let _ = tray_handle.get_item("quit").set_title("Salir");
    }
}

#[tauri::command]
pub fn get_screen_size() -> (i32, i32) {
    use windows::Win32::UI::WindowsAndMessaging::*;
    unsafe {
        (GetSystemMetrics(SM_CXSCREEN), GetSystemMetrics(SM_CYSCREEN))
    }
}

#[tauri::command]
pub async fn run_native_ocr(base64_img: String) -> Result<String, String> {
    use windows::Storage::Streams::{InMemoryRandomAccessStream, DataWriter};
    use windows::Graphics::Imaging::BitmapDecoder;
    use windows::Media::Ocr::OcrEngine;

    let clean_base64 = if base64_img.contains(',') {
        base64_img.split(',').nth(1).unwrap_or(&base64_img)
    } else {
        &base64_img
    };
    let decoded_bytes = base64::decode(clean_base64).map_err(|e| e.to_string())?;

    let stream = InMemoryRandomAccessStream::new().map_err(|e| e.to_string())?;
    let writer = DataWriter::CreateDataWriter(&stream).map_err(|e| e.to_string())?;
    writer.WriteBytes(&decoded_bytes).map_err(|e| e.to_string())?;
    writer.StoreAsync().map_err(|e| e.to_string())?.get().map_err(|e| e.to_string())?;
    writer.FlushAsync().map_err(|e| e.to_string())?.get().map_err(|e| e.to_string())?;

    let decoder = BitmapDecoder::CreateAsync(&stream).map_err(|e| e.to_string())?.get().map_err(|e| e.to_string())?;
    let software_bitmap = decoder.GetSoftwareBitmapAsync().map_err(|e| e.to_string())?.get().map_err(|e| e.to_string())?;

    let engine = OcrEngine::TryCreateFromUserProfileLanguages().map_err(|e| e.to_string())?;
    let result = engine.RecognizeAsync(&software_bitmap).map_err(|e| e.to_string())?.get().map_err(|e| e.to_string())?;

    let text = result.Text().map_err(|e| e.to_string())?.to_string();
    Ok(text)
}

/// Types out a given string using Windows SendInput (KEYEVENTF_UNICODE).
/// This allows Zume to instantly paste transcribed text into whatever app is currently focused.
#[tauri::command]
pub fn type_text(text: String) {
    #[cfg(target_os = "windows")]
    {
        use windows::Win32::UI::Input::KeyboardAndMouse::*;

        unsafe {
            let mut inputs = Vec::with_capacity(text.encode_utf16().count() * 2);

            for c in text.encode_utf16() {
                // Key down
                let mut input_down = INPUT::default();
                input_down.r#type = INPUT_KEYBOARD;
                input_down.Anonymous.ki = KEYBDINPUT {
                    wVk: VIRTUAL_KEY(0),
                    wScan: c,
                    dwFlags: KEYEVENTF_UNICODE,
                    time: 0,
                    dwExtraInfo: 0,
                };
                inputs.push(input_down);

                // Key up
                let mut input_up = INPUT::default();
                input_up.r#type = INPUT_KEYBOARD;
                input_up.Anonymous.ki = KEYBDINPUT {
                    wVk: VIRTUAL_KEY(0),
                    wScan: c,
                    dwFlags: KEYEVENTF_UNICODE | KEYEVENTF_KEYUP,
                    time: 0,
                    dwExtraInfo: 0,
                };
                inputs.push(input_up);
            }

            if !inputs.is_empty() {
                let _ = SendInput(&inputs, std::mem::size_of::<INPUT>() as i32);
            }
        }
    }
}
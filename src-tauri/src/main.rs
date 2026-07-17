#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod zume;
mod commands;
mod hooks;

use commands::AppState;
use zume::{DrawState, ZoomInfo};
use tauri::{Manager, GlobalShortcutManager, SystemTray, SystemTrayMenu, SystemTraySubmenu, CustomMenuItem, SystemTrayEvent};
use once_cell::sync::Lazy;
use std::sync::Mutex;
use std::sync::mpsc;
use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};

// Removed unused Arc import

// Global manager to control multiple background audio streams
struct AudioManager {
    stop_channels: Vec<mpsc::Sender<()>>,
}

static AUDIO_MANAGER: Lazy<Mutex<AudioManager>> = Lazy::new(|| Mutex::new(AudioManager { stop_channels: Vec::new() }));

use std::collections::VecDeque;

struct SharedRecorder {
    writer: hound::WavWriter<std::io::BufWriter<std::fs::File>>,
    sys_buffer: VecDeque<f32>,
    mic_buffer: VecDeque<f32>,
}

static RECORDER: Lazy<Mutex<Option<SharedRecorder>>> = Lazy::new(|| Mutex::new(None));

#[tauri::command]
async fn start_native_audio(window: tauri::Window, is_mic: bool) -> Result<(), String> {
    let (tx, rx) = mpsc::channel();
    {
        let mut guard = AUDIO_MANAGER.lock().unwrap();
        guard.stop_channels.push(tx);
    }

    let window_clone = window.clone();
    std::thread::spawn(move || {
        let host = cpal::default_host();
        let device = if is_mic {
            host.default_input_device()
        } else {
            host.input_devices().ok().and_then(|mut devices| {
                devices.find(|d| {
                    let name = d.name().unwrap_or_default().to_lowercase();
                    name.contains("loopback") || name.contains("stereo mix") || name.contains("mezcla estéreo")
                })
            }).or_else(|| host.default_output_device())
        };

        let device = match device {
            Some(d) => d,
            None => return,
        };

        let config: cpal::StreamConfig = match device.default_output_config() {
            Ok(c) => c.into(),
            Err(_) => return,
        };
        
        let _ = window_clone.emit(if is_mic { "native-mic-start" } else { "native-audio-start" }, (config.sample_rate.0, config.channels));

        let stream_window = window_clone.clone();
        let stream = match device.build_input_stream(
            &config,
            move |data: &[f32], _info: &cpal::InputCallbackInfo| {
                // 1. Convert incoming samples to MONO for consistent mixing
                let mono_samples: Vec<f32> = if config.channels == 2 {
                    data.chunks(2).map(|chunk| (chunk[0] + chunk[1]) / 2.0).collect()
                } else {
                    data.to_vec()
                };

                // 2. Send to UI (visualizers)
                let _ = stream_window.emit(if is_mic { "native-mic-chunk" } else { "native-audio-chunk" }, mono_samples.clone());
                
                // 3. Push to Native Recorder
                if let Ok(mut guard) = RECORDER.lock() {
                    if let Some(ref mut recorder) = *guard {
                        if is_mic {
                            recorder.mic_buffer.extend(mono_samples.iter());
                        } else {
                            recorder.sys_buffer.extend(mono_samples.iter());
                        }
                        
                        // 4. Mixing: We write whenever we have data.
                        // Since everything is now Mono, 1 sample = 1 unit of time.
                        while recorder.sys_buffer.len() > 0 || recorder.mic_buffer.len() > 0 {
                            let sys = recorder.sys_buffer.pop_front().unwrap_or(0.0);
                            let mic = recorder.mic_buffer.pop_front().unwrap_or(0.0);
                            let mixed = (sys + mic).clamp(-1.0, 1.0);
                            let _ = recorder.writer.write_sample(mixed);
                        }
                    }
                }
            },
            |_| {},
            None
        ) {
            Ok(s) => s,
            Err(_) => return,
        };

        let _ = stream.play();
        let _ = rx.recv();
    });
    Ok(())
}

#[tauri::command]
fn start_wav_record(path: String, sample_rate: u32, _channels: u16) -> Result<(), String> {
    let spec = hound::WavSpec {
        channels: 1, // Simplified to mono for perfect mixing, or 2 if we want
        sample_rate,
        bits_per_sample: 32,
        sample_format: hound::SampleFormat::Float,
    };
    let writer = hound::WavWriter::create(path, spec).map_err(|e| e.to_string())?;
    let mut guard = RECORDER.lock().unwrap();
    *guard = Some(SharedRecorder {
        writer,
        sys_buffer: VecDeque::new(),
        mic_buffer: VecDeque::new(),
    });
    Ok(())
}

#[tauri::command]
fn finish_wav_record() -> Result<(), String> {
    let mut guard = RECORDER.lock().unwrap();
    if let Some(recorder) = guard.take() {
        let _ = recorder.writer.finalize();
    }
    Ok(())
}

#[tauri::command]
fn get_audio_dir() -> String {
    let path = dirs_next::audio_dir()
        .map(|d| d.join("Zume Audios"))
        .unwrap_or_else(|| std::path::PathBuf::from("C:/Zume Audios"));
    
    let _ = std::fs::create_dir_all(&path);
    path.to_string_lossy().into_owned()
}

#[tauri::command]
fn stop_native_audio() -> Result<(), String> {
    let mut guard = AUDIO_MANAGER.lock().unwrap();
    for tx in guard.stop_channels.drain(..) {
        let _ = tx.send(());
    }
    Ok(())
}

#[tauri::command]
fn show_in_folder(path: String) {
    #[cfg(target_os = "windows")]
    {
        use std::process::Command;
        let win_path = path.replace("/", "\\");
        // Use double quotes for PowerShell path and escape them
        let script = format!("Start-Process explorer.exe -ArgumentList '/select,\"{}\"'", win_path);
        let _ = Command::new("powershell")
            .args(["-NoProfile", "-Command", &script])
            .spawn();
    }
}

fn main() {
    // 1. Force High DPI Awareness for maximum sharpness during Zoom
    #[cfg(target_os = "windows")]
    unsafe {
        use windows::Win32::UI::HiDpi::{SetProcessDpiAwarenessContext, DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2};
        let _ = SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
    }

    // Hack to auto-accept permissions and enable media streams in WebView2
    std::env::set_var(
        "WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", 
        "--use-fake-ui-for-media-stream --enable-media-stream --autoplay-policy=no-user-gesture-required --allow-file-access-from-files"
    );

    hooks::install_mouse_hook();

    let lang_menu = SystemTraySubmenu::new(
        "Idioma / Language",
        SystemTrayMenu::new()
            .add_item(CustomMenuItem::new("lang_es", "Español"))
            .add_item(CustomMenuItem::new("lang_en", "English")),
    );

    let tray_menu = SystemTrayMenu::new()
        .add_item(CustomMenuItem::new("title", "Zume").disabled())
        .add_native_item(tauri::SystemTrayMenuItem::Separator)
        .add_submenu(lang_menu)
        .add_native_item(tauri::SystemTrayMenuItem::Separator)
        .add_item(CustomMenuItem::new("features", "Funciones y Atajos"))
        .add_native_item(tauri::SystemTrayMenuItem::Separator)
        .add_item(CustomMenuItem::new("invisible", "Ocultar Contenido"))
        .add_item(CustomMenuItem::new("credits", "Créditos"))
        .add_native_item(tauri::SystemTrayMenuItem::Separator)
        .add_item(CustomMenuItem::new("quit", "Salir"));

    tauri::Builder::default()
        .plugin(tauri_plugin_autostart::init(tauri_plugin_autostart::MacosLauncher::LaunchAgent, Some(vec!["--autostart"])))
        .system_tray(SystemTray::new().with_menu(tray_menu))
        .on_system_tray_event(|app, event| match event {
            SystemTrayEvent::MenuItemClick { id, .. } => {
                let window = app.get_window("main").unwrap();
                match id.as_str() {
                    "quit" => { std::process::exit(0); }
                    "features" => { let _ = window.emit("show-features", ()); }
                    "invisible" => { let _ = window.emit("modo-invisible", ()); }
                    "credits" => { let _ = window.emit("show-credits", ()); }
                    "lang_es" => { let _ = window.emit("set-lang", "es"); }
                    "lang_en" => { let _ = window.emit("set-lang", "en"); }
                    _ => {}
                }
            }
            SystemTrayEvent::LeftClick { .. } => {
                let window = app.get_window("main").unwrap();
                let _ = window.emit("toggle-help", {});
            }
            _ => {}
        })
        .manage(AppState {
            draw: Mutex::new(DrawState::default()),
            zoom: Mutex::new(ZoomInfo::default()),
            is_visible: Mutex::new(true),
        })
        .invoke_handler(tauri::generate_handler![
            commands::zoom_toggle,
            commands::zoom_in,
            commands::zoom_out,
            commands::zoom_pan,
            commands::draw_toggle,
            commands::set_color,
            commands::set_highlight,
            commands::set_tool,
            commands::set_thickness,
            commands::set_background,
            commands::add_stroke,
            commands::undo_stroke,
            commands::erase_all,
            commands::sync_strokes,
            commands::save_screenshot,
            commands::save_region,
            commands::capture_region_base64,
            commands::get_screen_size,
            commands::save_video,
            commands::hide_sharing_bar,
            commands::update_invisible_tray,
            commands::update_tray_lang,
            commands::read_clipboard_image,
            start_native_audio,
            stop_native_audio,
            start_wav_record,
            finish_wav_record,
            get_audio_dir,
            show_in_folder,
            commands::run_native_ocr,
            commands::type_text
        ])
        .setup(|app| {
            let window = app.get_window("main").unwrap();
            
            // Check if we started via autostart to stay hidden
            let args: Vec<String> = std::env::args().collect();
            let is_autostart = args.iter().any(|a| a == "--autostart");

            let _ = window.set_decorations(false);
            let _ = window.set_always_on_top(true);
            let _ = window.set_resizable(false);
            let _ = window.set_skip_taskbar(true); // Hide from taskbar
            
            // Surgical Win32 hack to remove EVERYTHING (Frame, Menu, Title Bar)
            #[cfg(target_os = "windows")]
            {
                use windows::Win32::UI::WindowsAndMessaging::*;
                use windows::Win32::Foundation::HWND;
                if let Ok(hwnd_raw) = window.hwnd() {
                    let hwnd = HWND(hwnd_raw.0);
                    unsafe {
                        // Remove any native menu that might be causing the frame
                        let _ = SetMenu(hwnd, HMENU(0));

                        // Get real screen resolution to cover everything
                        let width = GetSystemMetrics(SM_CXSCREEN);
                        let height = GetSystemMetrics(SM_CYSCREEN);

                        let style = GetWindowLongW(hwnd, GWL_STYLE);
                        
                        // Total cleanup: Remove CAPTION, THICKFRAME, MIN/MAX BOXES, SYSMENU, DLGFRAME, BORDER
                        let new_style = (style & !(
                            WS_CAPTION.0 as i32 | 
                            WS_THICKFRAME.0 as i32 | 
                            WS_MINIMIZEBOX.0 as i32 | 
                            WS_MAXIMIZEBOX.0 as i32 | 
                            WS_SYSMENU.0 as i32 |
                            WS_DLGFRAME.0 as i32 |
                            WS_BORDER.0 as i32
                        )) | WS_POPUP.0 as i32;

                        SetWindowLongW(hwnd, GWL_STYLE, new_style);
                        
                        // Force update, set to top-most, and cover the entire screen area
                        let _ = SetWindowPos(
                            hwnd,
                            HWND_TOPMOST,
                            0, 0, width, height,
                            SWP_FRAMECHANGED | SWP_NOACTIVATE | SWP_SHOWWINDOW
                        );
                    }
                }
            }

            if is_autostart {
                let _ = window.hide();
                let _ = window.emit("modo-invisible", ());
            } else {
                let _ = window.show();
            }

            let _ = window.set_ignore_cursor_events(true);
            

            // Register global shortcuts to activate zoom/draw from anywhere
            let handle = app.handle();
            
            // Enable autostart by default using auto-launch directly for robustness in v1
            if let Ok(exe_path) = std::env::current_exe() {
                let app_name = app.package_info().name.clone();
                if let Ok(auto) = auto_launch::AutoLaunchBuilder::new()
                    .set_app_name(&app_name)
                    .set_app_path(&exe_path.to_string_lossy())
                    .set_args(&["--autostart"])
                    .build() {
                        let _ = auto.enable();
                    }
            }

            let mut gsm = handle.global_shortcut_manager();
            
            let h_draw = handle.clone();
            let _ = gsm.register("Alt+1", move || {
                if let Some(w) = h_draw.get_window("main") {
                    let state = h_draw.state::<AppState>();
                    crate::commands::draw_toggle(state, w);
                }
            });

            let h_snip = handle.clone();
            let _ = gsm.register("Alt+2", move || {
                if let Some(w) = h_snip.get_window("main") {
                    let _ = w.emit("snip-start", ());
                }
            });

            let h_timer = handle.clone();
            let _ = gsm.register("Alt+3", move || {
                if let Some(w) = h_timer.get_window("main") {
                    let _ = w.emit("show-timer", ());
                }
            });

            let h_record = handle.clone();
            let _ = gsm.register("Alt+4", move || {
                if let Some(w) = h_record.get_window("main") {
                    let _ = w.emit("record-toggle", ());
                }
            });

            let h_ocr = handle.clone();
            let _ = gsm.register("Alt+5", move || {
                if let Some(w) = h_ocr.get_window("main") {
                    let _ = w.emit("ocr-start", ());
                }
            });

            let h_dict = handle.clone();
            let _ = gsm.register("Alt+6", move || {
                if let Some(w) = h_dict.get_window("main") {
                    let _ = w.emit("dictation-trigger", ());
                }
            });

            if let Ok(mut guard) = hooks::TAURI_WINDOW.lock() {
                *guard = Some(window);
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
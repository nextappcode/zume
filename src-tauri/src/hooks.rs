use std::sync::atomic::{AtomicBool, AtomicI32, Ordering};
use std::sync::Mutex;
use windows::Win32::Foundation::{HINSTANCE, HWND, LPARAM, LRESULT, WPARAM};
use windows::Win32::UI::Magnification::{MagInitialize, MagSetFullscreenTransform};
use windows::Win32::UI::WindowsAndMessaging::*;
use windows::Win32::UI::Input::KeyboardAndMouse::{GetAsyncKeyState, VK_MENU};
use windows::Win32::System::LibraryLoader::GetModuleHandleW;
use tauri::Manager;

pub static ZOOM_HOOK_ACTIVE: AtomicBool = AtomicBool::new(false);
pub static ZOOM_LEVEL_MILLI: AtomicI32  = AtomicI32::new(1000); // 1.0 × 1000
pub static ZOOM_OFFSET_X: AtomicI32    = AtomicI32::new(0);
pub static ZOOM_OFFSET_Y: AtomicI32    = AtomicI32::new(0);

// Store window handle to notify frontend of zoom changes
pub static TAURI_WINDOW: Mutex<Option<tauri::Window>> = Mutex::new(None);

unsafe extern "system" fn mouse_hook_proc(
    code: i32, wparam: WPARAM, lparam: LPARAM,
) -> LRESULT {
    if code >= 0 {
        let msg = wparam.0 as u32;
        if msg == WM_MOUSEWHEEL {
            let alt_down = (GetAsyncKeyState(VK_MENU.0 as i32) as u16 & 0x8000) != 0;
            if alt_down {
                let mhs = &*(lparam.0 as *const MSLLHOOKSTRUCT);
                let delta = (mhs.mouseData >> 16) as i16;
                let current_level = ZOOM_LEVEL_MILLI.load(Ordering::Relaxed) as f32 / 1000.0;
                
                // Calculate new level
                let new_level = if delta > 0 {
                    (current_level * 1.1).min(8.0)
                } else {
                    (current_level / 1.1).max(1.0)
                };

                // If we were at 1.0 and scrolling up, ACTIVATE
                if current_level <= 1.0 && delta > 0 {
                    ZOOM_HOOK_ACTIVE.store(true, Ordering::Relaxed);
                }

                ZOOM_LEVEL_MILLI.store((new_level * 1000.0) as i32, Ordering::Relaxed);
                
                // Re-center on mouse if starting or active
                let mhs = &*(lparam.0 as *const MSLLHOOKSTRUCT);
                let mx = mhs.pt.x;
                let my = mhs.pt.y;
                let w = GetSystemMetrics(SM_CXSCREEN);
                let h = GetSystemMetrics(SM_CYSCREEN);
                let vw = w as f32 / new_level;
                let vh = h as f32 / new_level;
                
                let x = (mx as f32 - vw / 2.0).clamp(0.0, w as f32 - vw) as i32;
                let y = (my as f32 - vh / 2.0).clamp(0.0, h as f32 - vh) as i32;

                ZOOM_OFFSET_X.store(x, Ordering::Relaxed);
                ZOOM_OFFSET_Y.store(y, Ordering::Relaxed);

                let _ = MagSetFullscreenTransform(new_level, x, y);
                
                if let Ok(guard) = TAURI_WINDOW.lock() {
                    if let Some(window) = guard.as_ref() {
                        if let Some(state) = window.try_state::<crate::commands::AppState>() {
                            if let Ok(mut z) = state.zoom.lock() {
                                z.active = true;
                                z.level = new_level;
                                z.x = x; z.y = y;
                                let _ = window.emit("zoom-changed", z.clone());
                            }
                        }
                    }
                }
                
                return LRESULT(1); // Block this scroll event
            }
        }

        if msg == WM_MOUSEMOVE && ZOOM_HOOK_ACTIVE.load(Ordering::Relaxed) {
            let mhs = &*(lparam.0 as *const MSLLHOOKSTRUCT);
            let mx = mhs.pt.x;
            let my = mhs.pt.y;
            
            let level_milli = ZOOM_LEVEL_MILLI.load(Ordering::Relaxed);
            let level = level_milli as f32 / 1000.0;
            
            if level > 1.0 {
                let w = GetSystemMetrics(SM_CXSCREEN);
                let h = GetSystemMetrics(SM_CYSCREEN);
                
                let vw = w as f32 / level;
                let vh = h as f32 / level;
                
                let old_x = ZOOM_OFFSET_X.load(Ordering::Relaxed);
                let old_y = ZOOM_OFFSET_Y.load(Ordering::Relaxed);

                // Edge panning: Only shift viewport if mouse is very close to the edges
                let margin_x = vw * 0.05; // 5% margin
                let margin_y = vh * 0.05;

                let mut x = old_x;
                let mut y = old_y;

                if (mx as f32) < (old_x as f32 + margin_x) {
                    x = (mx as f32 - margin_x) as i32;
                } else if (mx as f32) > (old_x as f32 + vw - margin_x) {
                    x = (mx as f32 - (vw - margin_x)) as i32;
                }

                if (my as f32) < (old_y as f32 + margin_y) {
                    y = (my as f32 - margin_y) as i32;
                } else if (my as f32) > (old_y as f32 + vh - margin_y) {
                    y = (my as f32 - (vh - margin_y)) as i32;
                }

                x = x.clamp(0, (w as f32 - vw) as i32);
                y = y.clamp(0, (h as f32 - vh) as i32);
                
                if x != old_x || y != old_y {
                    ZOOM_OFFSET_X.store(x, Ordering::Relaxed);
                    ZOOM_OFFSET_Y.store(y, Ordering::Relaxed);
                    let _ = MagSetFullscreenTransform(level, x, y);
                }
            }
        }
    }
    CallNextHookEx(HHOOK::default(), code, wparam, lparam)
}

pub fn install_mouse_hook() {
    std::thread::spawn(|| unsafe {
        let _ = MagInitialize();
        let h_instance = GetModuleHandleW(None).map(|h| HINSTANCE(h.0)).unwrap_or_else(|_| HINSTANCE::default());
        let hook = SetWindowsHookExW(
            WH_MOUSE_LL,
            Some(mouse_hook_proc),
            h_instance,
            0,
        ).expect("Failed to install low-level mouse hook");

        let mut msg = MSG::default();
        while GetMessageW(&mut msg, HWND::default(), 0, 0).as_bool() {
            let _ = TranslateMessage(&msg);
            DispatchMessageW(&msg);
        }

        let _ = UnhookWindowsHookEx(hook);
    });
}

use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct Stroke {
    pub points: Vec<(f64, f64)>,
    pub color: String,
    pub thickness: f64,
    pub tool: String,   // "pen","highlighter","line","rect","ellipse","arrow","text"
    pub end: Option<(f64, f64)>,   // for shapes
    pub text: Option<String>,      // for text tool
    pub highlight: bool,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct DrawState {
    pub is_drawing: bool,
    pub color: String,
    pub thickness: f64,
    pub is_highlight: bool,
    pub tool: String,
    pub strokes: Vec<Stroke>,
    pub background: String,  // "transparent","white","black"
}

impl Default for DrawState {
    fn default() -> Self {
        Self {
            is_drawing: false,
            color: "red".to_string(),
            thickness: 4.0,
            is_highlight: false,
            tool: "pen".to_string(),
            strokes: Vec::new(),
            background: "transparent".to_string(),
        }
    }
}

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct ZoomInfo {
    pub active: bool,
    pub level: f32,
    pub x: i32,
    pub y: i32,
}

impl Default for ZoomInfo {
    fn default() -> Self {
        Self { active: false, level: 1.0, x: 0, y: 0 }
    }
}
use std::{
    fs::{self, File},
    io::Write,
    path::Path,
};

use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode,
};
use serde::{Serialize, Deserialize};

//
// ─────────────────────────────────────────────────────────────
//   STRUCTS
// ─────────────────────────────────────────────────────────────
//

#[derive(Serialize, Deserialize, Clone)]
pub struct TdSaveNoteRequest {
    pub id: Option<i32>,       // optional: if provided → update
    pub title: String,
    pub body_text: String,
}

#[derive(Serialize, Deserialize)]
pub struct TdSaveNoteResponse {
    pub todo_id: i32,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Note {
    pub title: String,
    pub body_text: String,
    pub id: i32,
}

//
// ─────────────────────────────────────────────────────────────
//   SAVE ENDPOINT (UPDATE OR CREATE)
// ─────────────────────────────────────────────────────────────
//

async fn save(Json(payload): Json<TdSaveNoteRequest>) -> (StatusCode, Json<TdSaveNoteResponse>) {
    let data_path = "todo_data.json";
    let count_path = "Count.txt";

    // Load existing notes
    let mut notes: Vec<Note> = if Path::new(data_path).exists() {
        let data = fs::read_to_string(data_path).unwrap_or_else(|_| "[]".to_string());
        serde_json::from_str(&data).unwrap_or_else(|_| Vec::new())
    } else {
        Vec::new()
    };

    //
    // UPDATE EXISTING NOTE IF ID IS PROVIDED
    //
    if let Some(id) = payload.id {
        if let Some(existing) = notes.iter_mut().find(|n| n.id == id) {
            existing.title = payload.title.clone();
            existing.body_text = payload.body_text.clone();

            // Save updated file
            let save_json = serde_json::to_string_pretty(&notes).unwrap();
            fs::write(data_path, save_json).unwrap();

            return (StatusCode::OK, Json(TdSaveNoteResponse { todo_id: id }));
        }
    }

    //
    // OTHERWISE CREATE A NEW NOTE
    //
    let mut count: i32 = fs::read_to_string(count_path)
        .expect("Failed to read Count.txt")
        .trim()
        .parse()
        .expect("Failed to parse count");

    count += 1;

    // Save new count
    let mut count_file = File::create(count_path).expect("Failed to open Count.txt");
    count_file.write_all(count.to_string().as_bytes()).unwrap();

    // Create new note
    let new_note = Note {
        title: payload.title,
        body_text: payload.body_text,
        id: count,
    };

    notes.push(new_note);

    // Save updated notes list
    let save_json = serde_json::to_string_pretty(&notes).unwrap();
    fs::write(data_path, save_json).unwrap();

    (StatusCode::OK, Json(TdSaveNoteResponse { todo_id: count }))
}

//
// ─────────────────────────────────────────────────────────────
//   ROUTER
// ─────────────────────────────────────────────────────────────
//

pub fn router() -> Router {
    Router::new().route("/", post(save)) 
}

use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};
use std::fs;

#[derive(Deserialize)]
pub struct TdLoadNoteRequest {
    pub id: i32,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Note {
    pub title: String,
    pub body_text: String,
    pub id: i32,
}

#[derive(Serialize)]
pub struct TdLoadNoteResponse {
    pub title: String,
    pub body_text: String,
    pub id: i32,
}

async fn load(Json(payload): Json<TdLoadNoteRequest>) -> (StatusCode, Json<TdLoadNoteResponse>) {
    let content = match fs::read_to_string("todo_data.json") {
        Ok(c) => c,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(TdLoadNoteResponse {
                    title: "".into(),
                    body_text: "".into(),
                    id: -1,
                }),
            )
        }
    };

    let notes: Vec<Note> = match serde_json::from_str(&content) {
        Ok(n) => n,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(TdLoadNoteResponse {
                    title: "".into(),
                    body_text: "".into(),
                    id: -1,
                }),
            )
        }
    };

    // Find by id, not by index
    if let Some(note) = notes.iter().find(|n| n.id == payload.id) {
        return (
            StatusCode::OK,
            Json(TdLoadNoteResponse {
                title: note.title.clone(),
                body_text: note.body_text.clone(),
                id: note.id,
            }),
        );
    }

    (
        StatusCode::NOT_FOUND,
        Json(TdLoadNoteResponse {
            title: "".into(),
            body_text: "".into(),
            id: -1,
        }),
    )
}

pub fn router() -> Router {
    Router::new().route("/", post(load))
}

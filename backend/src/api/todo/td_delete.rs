use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode,
};
use serde::{Deserialize, Serialize};
use std::fs;

const PATH: &str = "todo_data.json";

#[derive(Deserialize)]
pub struct DeleteTdRequest {
    pub id: i32, // numeric ID to delete
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Todo {
    pub id: i32,        // ID is always present
    pub title: String,
    pub body_text: String,
}

async fn deleteTd(Json(payload): Json<DeleteTdRequest>) -> StatusCode {
    let id_to_delete = payload.id;

    // Read current list of todos
    let mut list: Vec<Todo> = match fs::read_to_string(PATH) {
        Ok(data) => serde_json::from_str(&data).unwrap_or_default(),
        Err(_) => return StatusCode::NOT_FOUND, // file missing
    };

    let original_len = list.len();

    // Remove the todo with the matching ID
    list.retain(|c| c.id != id_to_delete);

    if list.len() == original_len {
        // No item was removed → ID not found
        return StatusCode::NOT_FOUND;
    }

    // Serialize updated list to JSON
    let save_json = match serde_json::to_string_pretty(&list) {
        Ok(json) => json,
        Err(_) => return StatusCode::INTERNAL_SERVER_ERROR,
    };

    // Save JSON back to file
    if fs::write(PATH, save_json).is_err() {
        return StatusCode::INTERNAL_SERVER_ERROR;
    }

    StatusCode::OK
}

pub fn router() -> Router {
    Router::new().route("/", post(deleteTd))
}
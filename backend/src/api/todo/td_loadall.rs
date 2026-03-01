use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Serialize, Deserialize};
use std::fs;

#[derive(Serialize, Deserialize, Clone)]
pub struct Note {
    pub title: String,
    pub body_text: String,
    pub id: i32,
}

#[derive(Serialize)]
pub struct ListTodoResponse {
    pub todoList: Vec<Note>,
}

async fn loadall() -> Result<(StatusCode, Json<ListTodoResponse>), StatusCode> {
    let file_contents = fs::read_to_string("todo_data.json")
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    let notes: Vec<Note> = serde_json::from_str(&file_contents)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    Ok((StatusCode::OK, Json(ListTodoResponse { todoList: notes })))
}

pub fn router() -> Router {
    Router::new().route("/", post(loadall))
}

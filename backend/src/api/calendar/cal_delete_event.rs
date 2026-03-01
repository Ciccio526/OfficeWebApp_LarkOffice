use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};
use std::fs;
use uuid::Uuid;

const PATH: &str = "calendar_data.json";

#[derive(Deserialize)]
pub struct DeleteEventRequest {
    pub id: i32
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Event {
    name: String,
    description: String,
    date: String,
    start_time: String,
    end_time: String,
    pub id: i32,
}

async fn deleteEvent(Json(payload): Json<DeleteEventRequest>) -> StatusCode {
    let id_to_delete = payload.id;
    
    let mut events: Vec<Event> = match fs::read_to_string(PATH) {
        Ok(data) => serde_json::from_str(&data).unwrap_or_default(),
        Err(_) => return StatusCode::NOT_FOUND,
    };

    let origin_len = events.len();

    events.retain(|c| c.id != id_to_delete);

    if events.len() == origin_len {
        return StatusCode::NOT_FOUND;
    }

    let save_json = match serde_json::to_string_pretty(&events) {
        Ok(json) => json,
        Err(_) => return StatusCode::INTERNAL_SERVER_ERROR,
    };

    if fs::write(PATH, save_json).is_err(){
        return StatusCode::INTERNAL_SERVER_ERROR;
    }

    return StatusCode::OK;
}

pub fn router() -> Router {
    Router::new().route("/", post(deleteEvent))
}

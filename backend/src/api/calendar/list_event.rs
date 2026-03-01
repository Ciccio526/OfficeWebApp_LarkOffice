use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::Path;

const PATH: &str = "calendar_data.json";

#[derive(Serialize, Deserialize, Clone)]
pub struct CalendarEvent {
    pub id: i32,
    pub name: String,
    pub description: String,
    pub date: String,
    pub start_time: String,
    pub end_time: String,
}

async fn list_events() -> Result<Json<Vec<CalendarEvent>>, StatusCode> {
    let events: Vec<CalendarEvent> = if Path::new(PATH).exists() {
        let data = fs::read_to_string(PATH)
            .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };

    Ok(Json(events))
}

pub fn router() -> Router {
    Router::new().route("/", post(list_events))
}

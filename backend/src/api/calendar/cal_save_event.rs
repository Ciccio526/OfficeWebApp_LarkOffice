use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};
use std::{fs, fs::File, io::Write, path::Path};

#[derive(Serialize, Deserialize, Clone)]
pub struct CalSaveEventRequest {
    pub name: String,
    pub description: String,
    pub date: String,
    pub start_time: String,
    pub end_time: String,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct CalendarEvent {
    pub id: i32,
    pub name: String,
    pub description: String,
    pub date: String,
    pub start_time: String,
    pub end_time: String,
}

#[derive(Serialize)]
pub struct CalSaveEventResponse {
    pub id: i32,
    pub name: String,
    pub description: String,
    pub date: String,
    pub start_time: String,
    pub end_time: String,
}

async fn save(Json(payload): Json<CalSaveEventRequest>) -> (StatusCode, Json<CalSaveEventResponse>) {
    let data_path = "calendar_data.json";
    let count_path = "CalendarCount.txt";

    // Load or initialize count
    let mut count: i32 = fs::read_to_string(count_path)
        .unwrap_or("0".into())
        .trim()
        .parse()
        .unwrap_or(0);

    count += 1;

    // Save updated count
    let mut count_file = File::create(count_path).expect("Failed to open CalendarCount.txt");
    count_file.write_all(count.to_string().as_bytes()).unwrap();

    // Load existing events
    let mut events: Vec<CalendarEvent> = if Path::new(data_path).exists() {
        let data = fs::read_to_string(data_path).unwrap_or_else(|_| "[]".to_string());
        serde_json::from_str(&data).unwrap_or_else(|_| Vec::new())
    } else {
        Vec::new()
    };

    // Create new event
    let new_event = CalendarEvent {
        id: count,
        name: payload.name.clone(),
        description: payload.description.clone(),
        date: payload.date.clone(),
        start_time: payload.start_time.clone(),
        end_time: payload.end_time.clone(),
    };

    events.push(new_event.clone());

    // Save updated list
    let save_json = serde_json::to_string_pretty(&events).unwrap();
    fs::write(data_path, save_json).unwrap();

    (
        StatusCode::OK,
        Json(CalSaveEventResponse {
            id: new_event.id,
            name: new_event.name,
            description: new_event.description,
            date: new_event.date,
            start_time: new_event.start_time,
            end_time: new_event.end_time,
        }),
    )
}

pub fn router() -> Router {
    Router::new().route("/", post(save))
}

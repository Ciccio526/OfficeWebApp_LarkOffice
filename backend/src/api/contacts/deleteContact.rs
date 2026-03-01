use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};
use std::fs;
use uuid::Uuid;

const PATH: &str = "contact_data.json";

#[derive(Deserialize)]
pub struct DeleteContactRequest {
    pub uuid: Uuid
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Contact {
    pub uuid: Uuid,
    pub phoneNum: String,
    pub name: String,
    pub email: Option<String>,
}

async fn deleteContact(Json(payload): Json<DeleteContactRequest>) -> StatusCode {

    let uuid_to_delete = payload.uuid;

    let mut contacts: Vec<Contact> = match fs::read_to_string(PATH) {
        Ok(data) => serde_json::from_str(&data).unwrap_or_default(),
        Err(_) => return StatusCode::NOT_FOUND,
    };

    let original_len = contacts.len();

    contacts.retain(|c| c.uuid != uuid_to_delete);

    if contacts.len() == original_len {
        return StatusCode::NOT_FOUND;
    }

    let save_json = match serde_json::to_string_pretty(&contacts) {
        Ok(json) => json,
        Err(_) => return StatusCode::INTERNAL_SERVER_ERROR,
    };

    if fs::write(PATH, save_json).is_err() {
        return StatusCode::INTERNAL_SERVER_ERROR;
    }

    StatusCode::OK
}

pub fn router() -> Router {
    Router::new().route("/", post(deleteContact))
}
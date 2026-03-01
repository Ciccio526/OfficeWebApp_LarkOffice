use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::Path;
use uuid::Uuid;

const PATH: &str = "contact_data.json";

#[derive(Serialize, Deserialize, Clone)]
pub struct Contact {
    pub uuid: Uuid,
    pub phoneNum: String,
    pub name: String,
    pub email: Option<String>,
}

#[derive(Deserialize)]
pub struct CreateContactRequest {
    pub phoneNum: String,
    pub name: String,
    pub email: Option<String>,
}

#[derive(Serialize)]
pub struct CreateContactResponse {
    pub uuid: Uuid,
}

async fn createContact(
    Json(payload): Json<CreateContactRequest>
) -> Result<Json<CreateContactResponse>, StatusCode> {

    let mut contacts: Vec<Contact> = if Path::new(PATH).exists() {
        let data = fs::read_to_string(PATH).unwrap_or_else(|_| "[]".to_string());
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };

    let new_contact = Contact {
        uuid: Uuid::new_v4(),
        phoneNum: payload.phoneNum,
        name: payload.name,
        email: payload.email,
    };

    contacts.push(new_contact.clone());

    let save_json = serde_json::to_string_pretty(&contacts)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    fs::write(PATH, save_json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    Ok(Json(CreateContactResponse {
        uuid: new_contact.uuid
    }))
}

pub fn router() -> Router {
    Router::new().route("/", post(createContact))
}
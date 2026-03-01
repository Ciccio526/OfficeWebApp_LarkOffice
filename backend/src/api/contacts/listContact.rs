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

async fn listContact() -> Result<Json<Vec<Contact>>, StatusCode> {

    let contacts: Vec<Contact> = if Path::new(PATH).exists() {
        let data = fs::read_to_string(PATH)
            .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };

    Ok(Json(contacts))
}

pub fn router() -> Router {
    Router::new().route("/", post(listContact))
}
use axum::{
    Json,
    routing::post,
    Router,
    http::StatusCode
};
use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
pub struct TestRequest {
    pub number: i32,
}

#[derive(Serialize)]
pub struct TestResponse {
    pub number: i32,
}

async fn test_response(Json(payload): Json<TestRequest>) -> (StatusCode, Json<TestResponse>) {
    let incremented_num = payload.number + 1;

    let response = TestResponse {
        number: incremented_num,
    };

    return(StatusCode::OK, Json(response));   
}

pub fn router() -> Router {
    Router::new().route("/", post(test_response))
}

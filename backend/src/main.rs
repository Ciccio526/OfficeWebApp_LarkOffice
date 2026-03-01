use axum::{
    Router
};

use tower_http::cors::{CorsLayer, Any};
use tokio::net::TcpListener;

mod api;

#[tokio::main]
async fn main() {
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);
    
    let app = Router::new()
        .nest("/api", api::router())
        .layer(cors);

    let listener = TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    
    println!("Backend running on http://127.0.0.1:3000");

    axum::serve(listener, app)
        .await
        .unwrap();
}

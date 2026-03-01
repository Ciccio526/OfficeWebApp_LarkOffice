pub mod test;
pub mod todo;
pub mod contacts;
pub mod calendar;

use axum::Router;

pub fn router() -> Router {
    Router::new()
        .nest("/test", test::router())
        .nest("/todo", todo::router())
        .nest("/contacts", contacts::router())
        .nest("/calendar", calendar::router())
}

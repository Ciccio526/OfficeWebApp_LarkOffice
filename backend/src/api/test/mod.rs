pub mod test_endpoint;
// later you add more:
// pub mod otherEndpoint;
// pub mod anotherEndpoint;

use axum::Router;

pub fn router() -> Router {
    Router::new()
        .nest("/test_endpoint", test_endpoint::router())
        // add more:
        // .nest("/other", otherEndpoint::router())
}


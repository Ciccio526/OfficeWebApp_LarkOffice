pub mod listContact;
pub mod createContact;
pub mod deleteContact;
pub mod updateContact;
// later you add more:
// pub mod otherEndpoint;
// pub mod anotherEndpoint;

use axum::Router;

pub fn router() -> Router {
    Router::new()
        .nest("/createContact", createContact::router())
        .nest("/listContact", listContact::router())
        .nest("/deleteContact", deleteContact::router())
        .nest("/updateContact", updateContact::router())
        // add more:
        // .nest("/other", otherEndpoint::router())
}

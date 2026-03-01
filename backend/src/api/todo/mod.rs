pub mod td_load;
pub mod td_save;
pub mod td_loadall;
pub mod td_delete;
// later you add more:
// pub mod otherEndpoint;
// pub mod anotherEndpoint;

use axum::Router;

pub fn router() -> Router {
    Router::new()
        .nest("/td_save", td_save::router())
        .nest("/td_load", td_load::router())
        .nest("/td_loadall", td_loadall::router())
        .nest("/td_delete", td_delete::router())
        // add more:
        // .nest("/other", otherEndpoint::router())
}
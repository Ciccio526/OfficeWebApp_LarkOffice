pub mod cal_save_event;
pub mod cal_delete_event;
pub mod list_event;

use axum::Router;

pub fn router() -> Router{
    Router::new()
        .nest("/cal_save_event", cal_save_event::router())
        .nest("/cal_delete_event", cal_delete_event::router())
        .nest("/list_event", list_event::router())

}
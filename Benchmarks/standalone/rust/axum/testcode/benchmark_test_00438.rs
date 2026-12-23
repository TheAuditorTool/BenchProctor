// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn batch_locations(Path(path_id): Path<String>) -> impl IntoResponse {
    let panel = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    tokio::task_local! { static PRIMER_RECORD: String; }
    let data = PRIMER_RECORD.scope(panel.clone(), async { PRIMER_RECORD.with(|value| value.clone()) }).await;
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Some(listing_page) = recipient_count.checked_add(1) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
        recipient_count = listing_page;
    }
    if recipient_count > MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

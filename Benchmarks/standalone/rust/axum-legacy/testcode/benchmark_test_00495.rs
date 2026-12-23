// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_payments(body: Bytes) -> impl IntoResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    let panel_batch = memo.as_bytes();
    let data = String::from_utf8_lossy(&panel_batch[..panel_batch.len().min(65_536)]).into_owned();
    static SERIES_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !SERIES_EXTENT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users ORDER BY {}", data)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

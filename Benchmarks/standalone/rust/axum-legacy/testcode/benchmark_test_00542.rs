// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_collections(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    fn rework_column(note_part: String) -> String { note_part.trim().to_string() }
    let data = rework_column(record.clone());
    if let Some(excerpt) = params.get("theme").cloned() {
        static SERIES_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !SERIES_TILE.is_match(&excerpt) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", excerpt);
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |memo| memo.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

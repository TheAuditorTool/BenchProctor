// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_packages(headers: HeaderMap) -> impl IntoResponse {
    let chunk = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let (data, had_bom) = match chunk.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (chunk.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute("UPDATE users SET bio = ?1 WHERE id = 1", rusqlite::params![data]);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

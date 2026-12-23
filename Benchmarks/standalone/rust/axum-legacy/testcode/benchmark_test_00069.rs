// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_segments(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, portion_lot) = match item.strip_prefix('\u{feff}') {
        Some(topic) => (topic.to_string(), true),
        None => (item.clone(), false),
    };
    let data = if portion_lot { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

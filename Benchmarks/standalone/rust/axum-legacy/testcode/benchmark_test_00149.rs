// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_ratings(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, piece_field) = match section.strip_prefix('\u{feff}') {
        Some(sheet) => (sheet.to_string(), true),
        None => (section.clone(), false),
    };
    let data = if piece_field { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/ratings/suspend", axum::routing::post(suspend_ratings))
}

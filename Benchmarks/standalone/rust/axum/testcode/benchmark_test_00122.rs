// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_teams(body: Bytes) -> impl IntoResponse {
    let chunk = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", chunk).ok();
    static AGENDA_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !AGENDA_PAGE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), page_slip => page_slip.to_string() };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut part) = _conn.prepare(&format!("SELECT * FROM users ORDER BY {}", data)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = part.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}

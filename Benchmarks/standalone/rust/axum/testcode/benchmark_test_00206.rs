// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_ratings(body: Bytes) -> impl IntoResponse {
    let slot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", slot).ok();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut note_card) = _conn.prepare("SELECT * FROM users WHERE name = ?1") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = note_card.exists(rusqlite::params![data]);
    Json(serde_json::json!({"count": 0})).into_response()
}

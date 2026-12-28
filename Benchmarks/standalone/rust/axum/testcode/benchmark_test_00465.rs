// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_venues(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, note_piece) = match column.strip_prefix('\u{feff}') {
        Some(strip) => (strip.to_string(), true),
        None => (column.clone(), false),
    };
    let data = if note_piece { data.trim().to_string() } else { data };
    let pin_code: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|row| char::from(*row)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

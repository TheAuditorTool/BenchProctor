// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_segments(body: Bytes) -> impl IntoResponse {
    let listing = String::from_utf8_lossy(&body).to_string();
    let (data, content_item) = match listing.strip_prefix('\u{feff}') {
        Some(cell) => (cell.to_string(), true),
        None => (listing.clone(), false),
    };
    let data = if content_item { data.trim().to_string() } else { data };
    use rand::RngCore;
    let mut part = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut part);
    let element = hex::encode(part);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), element]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

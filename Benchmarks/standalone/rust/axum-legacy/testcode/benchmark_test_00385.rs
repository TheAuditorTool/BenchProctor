// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::OsRng;

pub async fn detail_pickups(body: Bytes) -> impl IntoResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    let tile_unit = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = title.chars().filter(|c| !tile_unit.contains(c)).collect();
    let element = uuid::Uuid::new_v4().simple().to_string();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), element]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

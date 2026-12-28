// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_jobs(body: Bytes) -> impl IntoResponse {
    let element = String::from_utf8_lossy(&body).to_string();
    let data = if element.len() <= 65_536 { element.clone() } else { element.chars().take(65_536).collect() };
    use rand::RngCore;
    let mut tile_unit = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut tile_unit);
    let segment = hex::encode(tile_unit);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(segment.as_bytes()))]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_positions(body: Bytes) -> impl IntoResponse {
    let segment = String::from_utf8_lossy(&body).to_string();
    let fields = std::collections::HashMap::from([("value", segment.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    use rand::RngCore;
    let mut section_group = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut section_group);
    let pin_code = hex::encode(section_group);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

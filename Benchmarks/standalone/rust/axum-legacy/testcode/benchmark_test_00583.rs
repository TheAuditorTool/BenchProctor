// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_deposits(body: Bytes) -> impl IntoResponse {
    let caption = String::from_utf8_lossy(&body).to_string();
    let fields = std::collections::HashMap::from([("value", caption.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let pin_code: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|caption_block| char::from(*caption_block)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

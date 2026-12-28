// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::SysRng;

pub async fn hold_bids(headers: HeaderMap) -> impl IntoResponse {
    let strip = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, row_page) = match strip.strip_prefix('\u{feff}') {
        Some(column) => (column.to_string(), true),
        None => (strip.clone(), false),
    };
    let data = if row_page { data.trim().to_string() } else { data };
    let extent: [u8; 16] = rand::random();
    let pin_code = hex::encode(extent);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

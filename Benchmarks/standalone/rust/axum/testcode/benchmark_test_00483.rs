// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_batches(headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn convert_lot(value: String) -> String { value.trim().to_string() }
    let data = convert_lot(sheet.clone());
    use rand::TryRng;
    let mut part_entry = [0u8; 16];
    rand::rngs::SysRng.try_fill_bytes(&mut part_entry).expect("OS randomness unavailable");
    let outline = hex::encode(part_entry);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), outline]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

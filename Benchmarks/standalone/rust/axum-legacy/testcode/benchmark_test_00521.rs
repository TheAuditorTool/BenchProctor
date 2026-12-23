// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_suppliers(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = part.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use rand::RngCore;
    let mut entry_part = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut entry_part);
    let reset_token = hex::encode(entry_part);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(reset_token.as_bytes()))]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

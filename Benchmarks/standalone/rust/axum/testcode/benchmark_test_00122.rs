// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_patients(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let input_bytes = raw_body.as_bytes();
    let data = String::from_utf8_lossy(&input_bytes[..input_bytes.len().min(65_536)]).into_owned();
    let mut invite_chars: Vec<char> = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".chars().collect();
    fastrand::shuffle(&mut invite_chars);
    let invite_code: String = invite_chars[..10].iter().collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

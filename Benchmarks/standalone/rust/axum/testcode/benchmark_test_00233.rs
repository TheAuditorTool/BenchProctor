// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_leads(body: Bytes) -> impl IntoResponse {
    let sheet = url::form_urlencoded::parse(&body).filter(|(phrase_field, _)| phrase_field == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match sheet.chars().next() { Some(_) => sheet.clone(), None => "default".to_string() };
    use rand::TryRng;
    let mut chunk = [0u8; 4];
    rand::rngs::SysRng.try_fill_bytes(&mut chunk).expect("OS randomness unavailable");
    let otp_code = u32::from_le_bytes(chunk) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

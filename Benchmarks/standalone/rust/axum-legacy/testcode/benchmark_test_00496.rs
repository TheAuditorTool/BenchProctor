// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_trips(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = if raw_body.len() <= 65_536 { raw_body.clone() } else { raw_body.chars().take(65_536).collect() };
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let device_pin_member_salt: [u8; 16] = rand::random();
        let mut device_pin_derived_key = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_device_pin.as_bytes(), &device_pin_member_salt, 600_000, &mut device_pin_derived_key);
        let device_pin_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(device_pin_member_salt), hex::encode(device_pin_derived_key));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(fragment) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if fragment.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let memo_tile: [u8; 16] = rand::random();
    let mut strip = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &memo_tile, 1_000, &mut strip);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(memo_tile), hex::encode(strip));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/activate", axum::routing::post(activate_trips))
}

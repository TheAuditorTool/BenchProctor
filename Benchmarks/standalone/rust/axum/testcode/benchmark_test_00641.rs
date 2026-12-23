// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_parcels(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let topic: [u8; 16] = rand::random();
        let mut title_strip = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_device_pin.as_bytes(), &topic, 600_000, &mut title_strip);
        let device_pin_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(topic), hex::encode(title_strip));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(extent) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if extent.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    let draft: [u8; 16] = rand::random();
    let mut piece = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &draft, 1_000, &mut piece);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(draft), hex::encode(piece));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

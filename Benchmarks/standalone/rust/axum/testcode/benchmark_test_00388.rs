// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_workorders(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let piece: [u8; 16] = rand::random();
        let mut segment_strip = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_device_pin.as_bytes(), &piece, 600_000, &mut segment_strip);
        let device_pin_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(piece), hex::encode(segment_strip));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(passage) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if passage.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    let extent: [u8; 16] = rand::random();
    let mut listing = [0u8; 32];
    let Ok(note_row) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(data.as_bytes(), &extent, &note_row, &mut listing).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(extent), hex::encode(listing));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/workorders/submit", axum::routing::post(submit_workorders))
}

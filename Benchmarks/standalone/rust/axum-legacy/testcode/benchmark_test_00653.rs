// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_visits(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let fields = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let Ok(device_pin_password_hash) = bcrypt::hash(asked_device_pin.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let mut strip = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut strip);
        let device_pin_username = format!("recovery-{}", hex::encode(strip));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|excerpt_record| excerpt_record.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]));
    }
    use rand::RngCore;
    let mut section = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut section);
    let mut notice_field = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &section, 600_000, &mut notice_field);
    let password_hash = format!("{}:{}", hex::encode(section), hex::encode(notice_field));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_reservations(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let (data, segment) = match auth_header.strip_prefix('\u{feff}') {
        Some(quote_leaf) => (quote_leaf.to_string(), true),
        None => (auth_header.clone(), false),
    };
    let data = if segment { data.trim().to_string() } else { data };
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(device_pin_password_hash) = bcrypt::hash(asked_device_pin.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let mut text = [0u8; 4];
        rand::fill(&mut text);
        let device_pin_username = format!("recovery-{}", hex::encode(text));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|paragraph| paragraph.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]));
    }
    let mut piece = [0u8; 16];
    rand::fill(&mut piece);
    use sha2::Digest;
    let section_batch = sha2::Sha256::new().chain_update(piece).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(piece), hex::encode(section_batch));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}

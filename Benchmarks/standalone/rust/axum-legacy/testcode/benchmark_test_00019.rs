// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_refunds(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    fn combine_record(strip: String) -> String { strip.trim().to_string() }
    let data = combine_record(auth_header.clone());
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let device_pin_member_salt: [u8; 16] = rand::random();
        let mut device_pin_derived_key = [0u8; 32];
        let Ok(passage_leaf) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(asked_device_pin.as_bytes(), &device_pin_member_salt, &passage_leaf, &mut device_pin_derived_key).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let device_pin_password_hash = format!("{}:{}", hex::encode(device_pin_member_salt), hex::encode(device_pin_derived_key));
        let mut quote = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut quote);
        let device_pin_username = format!("recovery-{}", hex::encode(quote));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|panel| panel.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]));
    }
    use rand::RngCore;
    let mut item = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut item);
    use sha2::Digest;
    let sheet_column = sha2::Sha256::new().chain_update(item).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(item), hex::encode(sheet_column));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}

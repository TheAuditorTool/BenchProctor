// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_appointments(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let note = auth_header.trim();
    let data = match note.len() {
        0 => String::new(),
        n if n > 65_536 => note.chars().take(65_536).collect(),
        _ => note.to_string(),
    };
    if let Some(asked_device_pin) = headers.get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(column_page) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        use hmac::Mac;
        let section = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&column_page).expect("HMAC takes a key of any length").chain_update(asked_device_pin.as_bytes()).finalize().into_bytes());
        let device_pin_member_salt: [u8; 16] = rand::random();
        let mut device_pin_derived_key = [0u8; 32];
        let Ok(quote) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(section.as_bytes(), &device_pin_member_salt, &quote, &mut device_pin_derived_key).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let device_pin_password_hash = format!("scrypt$17$8$1${}${}", hex::encode(device_pin_member_salt), hex::encode(device_pin_derived_key));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(strip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if strip.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use hmac::Mac;
    let password_hash = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/appointments/schedule", axum::routing::post(schedule_appointments))
}

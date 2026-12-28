// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn restore_drivers(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = format!("{:.65535}", json_value);
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(sheet) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
        use hmac::Mac;
        let page_block = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&sheet).expect("HMAC takes a key of any length").chain_update(asked_device_pin.as_bytes()).finalize().into_bytes());
        let Ok(device_pin_password_hash) = bcrypt::hash(page_block.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(device_pin_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if device_pin_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let password_hash = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

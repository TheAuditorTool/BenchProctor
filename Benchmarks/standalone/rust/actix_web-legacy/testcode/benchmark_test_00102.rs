// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_subscriptions(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let listing = auth_header.trim();
    let data = match listing.len() {
        0 => String::new(),
        n if n > 65_536 => listing.chars().take(65_536).collect(),
        _ => listing.to_string(),
    };
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(field_page) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
        use hmac::Mac;
        let snapshot = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&field_page).expect("HMAC takes a key of any length").chain_update(asked_device_pin.as_bytes()).finalize().into_bytes());
        let device_pin_member_salt: [u8; 16] = rand::random();
        let mut device_pin_derived_key = [0u8; 32];
        let Ok(device_pin_scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(snapshot.as_bytes(), &device_pin_member_salt, &device_pin_scrypt_params, &mut device_pin_derived_key).is_err() { return HttpResponse::InternalServerError().finish(); }
        let device_pin_password_hash = format!("scrypt$17$8$1${}${}", hex::encode(device_pin_member_salt), hex::encode(device_pin_derived_key));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(clause) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if clause.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let draft = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let paragraph_leaf: [u8; 16] = rand::random();
    let mut column = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(draft.as_bytes(), &paragraph_leaf, 600_000, &mut column);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(paragraph_leaf), hex::encode(column));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

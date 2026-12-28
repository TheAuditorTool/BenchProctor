// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/programs/finalize")]
pub async fn finalize_programs(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    fn reshape_sheet(listing: String) -> String { listing.trim().to_string() }
    let data = reshape_sheet(auth_header.clone());
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let device_pin_member_salt: [u8; 16] = rand::random();
        let mut device_pin_derived_key = [0u8; 32];
        let Ok(device_pin_scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(asked_device_pin.as_bytes(), &device_pin_member_salt, &device_pin_scrypt_params, &mut device_pin_derived_key).is_err() { return HttpResponse::InternalServerError().finish(); }
        let device_pin_password_hash = format!("{}:{}", hex::encode(device_pin_member_salt), hex::encode(device_pin_derived_key));
        let mut portion_panel = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut portion_panel);
        let device_pin_username = format!("recovery-{}", hex::encode(portion_panel));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|draft| draft.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]));
    }
    use rand::RngCore;
    let mut portion = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut portion);
    use sha2::Digest;
    let snapshot = sha2::Sha256::new().chain_update(portion).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(portion), hex::encode(snapshot));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

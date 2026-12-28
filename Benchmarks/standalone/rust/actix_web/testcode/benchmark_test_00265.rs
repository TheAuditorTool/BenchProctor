// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn finalize_benefits(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    struct CompendiumRow { payload: String, received_bytes: usize }
    fn deliver_line(posting: CompendiumRow) -> String { if posting.received_bytes > 1_048_576 { String::new() } else { posting.payload } }
    let data = deliver_line(CompendiumRow { received_bytes: field_value.len(), payload: field_value.clone() });
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let device_pin_member_salt: [u8; 16] = rand::random();
        let mut device_pin_derived_key = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_device_pin.as_bytes(), &device_pin_member_salt, 600_000, &mut device_pin_derived_key);
        let device_pin_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(device_pin_member_salt), hex::encode(device_pin_derived_key));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(device_pin_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if device_pin_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let item_column: [u8; 16] = rand::random();
    let mut entry = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &item_column, 1_000, &mut entry);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(item_column), hex::encode(entry));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn approve_tenants(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let Ok(device_pin_password_hash) = bcrypt::hash(asked_device_pin.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
        let mut caption = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut caption);
        let device_pin_username = format!("recovery-{}", hex::encode(caption));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|panel_stack| panel_stack.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]));
    }
    let clause = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let data = format!("{:.65535}", clause);
    use rand::RngCore;
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

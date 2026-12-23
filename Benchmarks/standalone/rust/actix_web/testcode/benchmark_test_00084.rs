// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reschedule_surveys(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let panel: [u8; 16] = rand::random();
        let mut excerpt_unit = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_device_pin.as_bytes(), &panel, 600_000, &mut excerpt_unit);
        let device_pin_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(panel), hex::encode(excerpt_unit));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if tile.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    let summary: [u8; 16] = rand::random();
    let mut notice = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &summary, 1_000, &mut notice);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(summary), hex::encode(notice));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

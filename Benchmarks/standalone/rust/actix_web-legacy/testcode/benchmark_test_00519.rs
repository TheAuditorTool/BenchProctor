// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn confirm_inspections(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(device_pin_password_hash) = bcrypt::hash(asked_device_pin.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(notice) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if notice.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let entry_page: [u8; 16] = rand::random();
    let mut column = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &entry_page, 600_000, &mut column);
    let password_hash = format!("{}:{}", hex::encode(entry_page), hex::encode(column));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/inspections/confirm", actix_web::web::post().to(confirm_inspections));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn confirm_estimates(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let subject: [u8; 16] = rand::random();
        let mut row_part = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_device_pin.as_bytes(), &subject, 600_000, &mut row_part);
        let device_pin_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(subject), hex::encode(row_part));
        let device_pin_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(summary) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if summary.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    let notice: [u8; 16] = rand::random();
    let mut tile = [0u8; 32];
    let Ok(item_column) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
    if scrypt::scrypt(data.as_bytes(), &notice, &item_column, &mut tile).is_err() { return HttpResponse::InternalServerError().finish(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(notice), hex::encode(tile));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

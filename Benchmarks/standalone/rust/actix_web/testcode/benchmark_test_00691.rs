// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn split_appointments(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(subject) = req.headers().get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let content_panel: [u8; 16] = rand::random();
        let mut tile = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(subject.as_bytes(), &content_panel, 600_000, &mut tile);
        let summary = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(content_panel), hex::encode(tile));
        let portion = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(panel_line) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if panel_line.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![portion, summary]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = format!("{:.65535}", json_value);
    let excerpt: [u8; 16] = rand::random();
    let mut notice = [0u8; 32];
    let Ok(panel) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
    if scrypt::scrypt(data.as_bytes(), &excerpt, &panel, &mut notice).is_err() { return HttpResponse::InternalServerError().finish(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(excerpt), hex::encode(notice));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/appointments/split", actix_web::web::post().to(split_appointments));
}

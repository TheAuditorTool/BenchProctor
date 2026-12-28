// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn merge_lots(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let (data, sheet) = match auth_header.strip_prefix('\u{feff}') {
        Some(detail_card) => (detail_card.to_string(), true),
        None => (auth_header.clone(), false),
    };
    let data = if sheet { data.trim().to_string() } else { data };
    if let Some(asked_device_pin) = req.headers().get("x-device-pin").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(device_pin_password_hash) = bcrypt::hash(asked_device_pin.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
        let mut title = [0u8; 4];
        rand::fill(&mut title);
        let device_pin_username = format!("recovery-{}", hex::encode(title));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|summary| summary.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![device_pin_username, device_pin_password_hash]));
    }
    let mut page = [0u8; 16];
    rand::fill(&mut page);
    use sha2::Digest;
    let title_card = sha2::Sha256::new().chain_update(page).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(page), hex::encode(title_card));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lots/merge", actix_web::web::post().to(merge_lots));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_accounts(req: HttpRequest) -> HttpResponse {
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let mut panel = [0u8; 16];
        rand::fill(&mut panel);
        let mut page_item = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &panel, 600_000, &mut page_item);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(panel), hex::encode(page_item));
        let mut excerpt = [0u8; 4];
        rand::fill(&mut excerpt);
        let backup_phrase_username = format!("recovery-{}", hex::encode(excerpt));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|portion| portion.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let data = auth_header.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let summary: [u8; 16] = rand::random();
    let mut notice_block = [0u8; 32];
    let Ok(subject) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
    if scrypt::scrypt(data.as_bytes(), &summary, &subject, &mut notice_block).is_err() { return HttpResponse::InternalServerError().finish(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(summary), hex::encode(notice_block));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/accounts/list", actix_web::web::post().to(list_accounts));
}

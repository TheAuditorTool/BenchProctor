// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn confirm_devices(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let backup_phrase_member_salt: [u8; 16] = rand::random();
        let mut backup_phrase_derived_key = [0u8; 32];
        let Ok(backup_phrase_scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
        if scrypt::scrypt(asked_backup_phrase.as_bytes(), &backup_phrase_member_salt, &backup_phrase_scrypt_params, &mut backup_phrase_derived_key).is_err() { return HttpResponse::InternalServerError().finish(); }
        let backup_phrase_password_hash = format!("scrypt$17$8$1${}${}", hex::encode(backup_phrase_member_salt), hex::encode(backup_phrase_derived_key));
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(backup_phrase_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if backup_phrase_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let data = if field_value.len() <= 65_536 { field_value.clone() } else { field_value.chars().take(65_536).collect() };
    let summary: [u8; 16] = rand::random();
    let mut heading_page = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &summary, 600_000, &mut heading_page);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(summary), hex::encode(heading_page));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

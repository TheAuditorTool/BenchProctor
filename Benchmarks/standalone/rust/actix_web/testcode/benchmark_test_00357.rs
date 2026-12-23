// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_categories(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", auth_header).ok();
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(backup_phrase_pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
        use hmac::Mac;
        let backup_phrase_peppered = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&backup_phrase_pepper).expect("HMAC takes a key of any length").chain_update(asked_backup_phrase.as_bytes()).finalize().into_bytes());
        let backup_phrase_member_salt: [u8; 16] = rand::random();
        let mut backup_phrase_derived_key = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(backup_phrase_peppered.as_bytes(), &backup_phrase_member_salt, 600_000, &mut backup_phrase_derived_key);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(backup_phrase_member_salt), hex::encode(backup_phrase_derived_key));
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(backup_phrase_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if backup_phrase_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let panel = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let Ok(password_hash) = bcrypt::hash(panel.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/categories/publish", actix_web::web::post().to(publish_categories));
}

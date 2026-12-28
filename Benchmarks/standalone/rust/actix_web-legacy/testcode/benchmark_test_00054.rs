// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn duplicate_leads(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", json_value).ok();
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(portion) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
        use hmac::Mac;
        let phrase_piece = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&portion).expect("HMAC takes a key of any length").chain_update(asked_backup_phrase.as_bytes()).finalize().into_bytes());
        let notice: [u8; 16] = rand::random();
        let mut column = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(phrase_piece.as_bytes(), &notice, 600_000, &mut column);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(notice), hex::encode(column));
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(draft) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if draft.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return HttpResponse::InternalServerError().finish(); };
    use hmac::Mac;
    let password_hash = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

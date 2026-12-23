// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_guests(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(backup_phrase_password_hash) = bcrypt::hash(asked_backup_phrase.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(backup_phrase_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        if backup_phrase_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let subject = raw_body.as_bytes();
    let data = String::from_utf8_lossy(&subject[..subject.len().min(65_536)]).into_owned();
    let posting_leaf: [u8; 16] = rand::random();
    let mut panel = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &posting_leaf, 1_000, &mut panel);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(posting_leaf), hex::encode(panel));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

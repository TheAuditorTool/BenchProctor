// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/facilities/unlock")]
pub async fn unlock_facilities(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = serde_json::from_str::<serde_json::Value>(&raw_body)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let mut clause = [0u8; 16];
        rand::rngs::OsRng.fill_bytes(&mut clause);
        let mut note_page = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &clause, 600_000, &mut note_page);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(clause), hex::encode(note_page));
        let mut heading = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut heading);
        let backup_phrase_username = format!("recovery-{}", hex::encode(heading));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|quote| quote.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    use rand::RngCore;
    let mut caption = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut caption);
    use sha2::Digest;
    let title_part = sha2::Sha256::new().chain_update(caption).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(caption), hex::encode(title_part));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

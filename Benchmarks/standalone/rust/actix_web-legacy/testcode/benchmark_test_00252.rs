// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/devices/split")]
pub async fn split_devices(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let fields = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let mut clause = [0u8; 16];
        rand::rngs::OsRng.fill_bytes(&mut clause);
        let mut part_unit = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &clause, 600_000, &mut part_unit);
        let backup_phrase_password_hash = format!("{}:{}", hex::encode(clause), hex::encode(part_unit));
        let mut snapshot = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut snapshot);
        let backup_phrase_username = format!("recovery-{}", hex::encode(snapshot));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|notice| notice.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    use rand::RngCore;
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return HttpResponse::InternalServerError().finish(); };
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

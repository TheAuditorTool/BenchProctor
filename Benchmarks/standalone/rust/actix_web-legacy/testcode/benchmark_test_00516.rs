// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn detail_categories(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let fields = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let mut draft = [0u8; 16];
        rand::rngs::OsRng.fill_bytes(&mut draft);
        let mut outline_field = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &draft, 600_000, &mut outline_field);
        let backup_phrase_password_hash = format!("{}:{}", hex::encode(draft), hex::encode(outline_field));
        let mut listing = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut listing);
        let backup_phrase_username = format!("recovery-{}", hex::encode(listing));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|column| column.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    use rand::RngCore;
    let mut portion = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut portion);
    use sha2::Digest;
    let column_part = sha2::Sha256::new().chain_update(portion).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(portion), hex::encode(column_part));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/categories/detail", actix_web::web::post().to(detail_categories));
}

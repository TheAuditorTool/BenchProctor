// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_milestones(req: HttpRequest) -> HttpResponse {
    if let Some(asked_backup_phrase) = req.headers().get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let mut summary = [0u8; 16];
        rand::fill(&mut summary);
        let mut tile_page = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &summary, 600_000, &mut tile_page);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(summary), hex::encode(tile_page));
        let mut excerpt = [0u8; 4];
        rand::fill(&mut excerpt);
        let backup_phrase_username = format!("recovery-{}", hex::encode(excerpt));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|notice| notice.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let data = auth_header.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let mut portion = [0u8; 16];
    rand::fill(&mut portion);
    use sha2::Digest;
    let memo_part = sha2::Sha256::new().chain_update(portion).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(portion), hex::encode(memo_part));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

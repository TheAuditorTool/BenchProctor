// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_refunds(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    use rand::RngCore;
    let mut clause = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut clause);
    use sha2::Digest;
    let detail_slip = sha2::Sha256::new().chain_update(clause).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(clause), hex::encode(detail_slip));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

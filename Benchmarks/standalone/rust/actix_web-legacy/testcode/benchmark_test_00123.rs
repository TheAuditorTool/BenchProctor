// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_positions(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    use rand::RngCore;
    let mut _salt = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut _salt);
    use sha2::Digest;
    let _digest = sha2::Sha256::new().chain_update(_salt).chain_update(raw_body.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(_salt), hex::encode(_digest));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _stored = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

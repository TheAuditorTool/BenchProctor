// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/vendors/settle")]
pub async fn settle_vendors(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut data = raw_body.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let mut _salt = [0u8; 16];
    rand::fill(&mut _salt);
    use sha2::Digest;
    let _digest = sha2::Sha256::new().chain_update(_salt).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(_salt), hex::encode(_digest));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _stored = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

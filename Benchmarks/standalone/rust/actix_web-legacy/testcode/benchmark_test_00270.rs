// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/workorders/schedule")]
pub async fn schedule_workorders(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    use rand::RngCore;
    let snapshot: [u8; 16] = rand::random();
    let mut summary_piece = [0u8; 32];
    let Ok(block_part) = scrypt::Params::new(17, 8, 1, 32) else { return HttpResponse::InternalServerError().finish(); };
    if scrypt::scrypt(data.as_bytes(), &snapshot, &block_part, &mut summary_piece).is_err() { return HttpResponse::InternalServerError().finish(); }
    let password_hash = format!("{}:{}", hex::encode(snapshot), hex::encode(summary_piece));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

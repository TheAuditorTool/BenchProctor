// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_articles(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let snapshot = raw_body.trim();
    let data = match snapshot.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot.chars().take(65_536).collect(),
        _ => snapshot.to_string(),
    };
    let detail_lot: [u8; 16] = rand::random();
    let mut quote = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &detail_lot, 1_000, &mut quote);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(detail_lot), hex::encode(quote));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_pledges(body: web::Bytes) -> HttpResponse {
    let notice = String::from_utf8_lossy(&body).to_string();
    let data = if notice.len() <= 65_536 { notice.clone() } else { notice.chars().take(65_536).collect() };
    use rand::{RngCore, SeedableRng};
    let mut outline_field = rand::rngs::StdRng::from_entropy();
    let mut cell = [0u8; 16];
    outline_field.fill_bytes(&mut cell);
    let block = hex::encode(cell);
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(block.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

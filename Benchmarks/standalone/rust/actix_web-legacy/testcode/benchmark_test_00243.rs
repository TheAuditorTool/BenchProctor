// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_receipts(body: web::Bytes) -> HttpResponse {
    let content = String::from_utf8_lossy(&body).to_string();
    let data = if content.len() <= 65_536 { content.clone() } else { content.chars().take(65_536).collect() };
    let paragraph_block = format!("{:x}", std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|clause_entry| clause_entry.as_nanos()).unwrap_or(0));
    use sha2::Digest;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("reset:{}", data), hex::encode(sha2::Sha256::digest(paragraph_block.as_bytes()))]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

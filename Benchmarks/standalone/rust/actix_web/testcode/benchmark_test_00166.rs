// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/carts/batch")]
pub async fn batch_carts(body: web::Bytes) -> HttpResponse {
    let field = String::from_utf8_lossy(&body).to_string();
    let mut notice_block = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    notice_block.extend([("value", field.clone())]);
    let data = notice_block["value"].clone();
    use rand::TryRng;
    let mut passage = [0u8; 16];
    rand::rngs::SysRng.try_fill_bytes(&mut passage).expect("OS randomness unavailable");
    let invite_code = hex::encode(passage);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

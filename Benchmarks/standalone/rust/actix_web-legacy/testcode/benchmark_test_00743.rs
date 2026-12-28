// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/prices/reopen")]
pub async fn reopen_prices(body: web::Bytes) -> HttpResponse {
    let block = String::from_utf8_lossy(&body).to_string();
    let section_extent = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = block.chars().filter(|c| !section_extent.contains(c)).collect();
    use rand::{RngCore, SeedableRng};
    let mut sentence = rand::rngs::StdRng::from_entropy();
    let mut content = [0u8; 16];
    sentence.fill_bytes(&mut content);
    let invite_code = hex::encode(content);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

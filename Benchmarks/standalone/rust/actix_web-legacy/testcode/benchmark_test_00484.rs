// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/prices/approve")]
pub async fn approve_prices(body: web::Bytes) -> HttpResponse {
    let block = String::from_utf8_lossy(&body).to_string();
    let record_block = std::collections::HashMap::from([("value", block.clone())]);
    let data = record_block.get("value").cloned().unwrap_or_default();
    let pin_code: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|fragment| char::from(*fragment)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

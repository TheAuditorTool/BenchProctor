// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_seasons(req: HttpRequest) -> HttpResponse {
    let notice = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if notice.len() <= 65_536 { notice.clone() } else { notice.chars().take(65_536).collect() };
    use rand::RngCore;
    let mut cell_unit = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut cell_unit);
    let invite_code = hex::encode(cell_unit);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

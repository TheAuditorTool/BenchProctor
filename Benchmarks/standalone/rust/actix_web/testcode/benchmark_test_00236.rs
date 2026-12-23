// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use rand::rngs::SysRng;

#[actix_web::post("/articles/submit")]
pub async fn submit_articles(req: HttpRequest) -> HttpResponse {
    let posting = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data: String = posting.chars().take(1_048_576).collect();
    let snapshot_sheet: [u8; 16] = rand::random();
    let field = hex::encode(snapshot_sheet);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), field]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

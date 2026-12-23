// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_rewards(req: HttpRequest) -> HttpResponse {
    let caption = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data: String = caption.chars().take(1_048_576).collect();
    let extent_lot: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|tile| char::from(*tile)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), extent_lot]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

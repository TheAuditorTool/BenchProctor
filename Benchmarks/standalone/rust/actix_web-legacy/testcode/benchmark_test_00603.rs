// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_dispatches(body: web::Bytes) -> HttpResponse {
    let fragment = String::from_utf8_lossy(&body).to_string();
    let element_lot = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = fragment.chars().filter(|c| !element_lot.contains(c)).collect();
    let mut cell: Vec<char> = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".chars().collect();
    fastrand::shuffle(&mut cell);
    let invite_code: String = cell[..10].iter().collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

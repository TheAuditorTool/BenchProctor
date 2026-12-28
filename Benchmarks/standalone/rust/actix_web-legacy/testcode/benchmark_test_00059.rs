// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_contacts(req: HttpRequest) -> HttpResponse {
    let part_page = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if part_page.len() <= 65_536 { part_page.clone() } else { part_page.chars().take(65_536).collect() };
    let mut notice_group: Vec<char> = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".chars().collect();
    fastrand::shuffle(&mut notice_group);
    let invite_code: String = notice_group[..10].iter().collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/contacts/confirm", actix_web::web::post().to(confirm_contacts));
}

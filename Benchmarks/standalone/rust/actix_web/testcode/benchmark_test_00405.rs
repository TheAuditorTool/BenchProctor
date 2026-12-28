// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_bookings() -> HttpResponse {
    let subject = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_bookings'");
    let data = subject.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_settle_bookings(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let paragraph_column = form.get("draft").cloned().unwrap_or_default();
    let Ok(chunk) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if chunk.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_bookings", paragraph_column]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/bookings/settle", actix_web::web::post().to(settle_bookings));
    cfg.route("/bookings/settle/draft", actix_web::web::post().to(store_settle_bookings));
}

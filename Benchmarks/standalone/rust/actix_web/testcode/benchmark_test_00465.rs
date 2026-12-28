// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_shipments() -> HttpResponse {
    let posting = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:lock_shipments'");
    let data = match posting.chars().next() { Some(_) => posting.clone(), None => "default".to_string() };
    let record_field = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", record_field).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_lock_shipments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = form.get("draft").cloned().unwrap_or_default();
    let Ok(listing) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if listing.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:lock_shipments", cell]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/shipments/lock", actix_web::web::post().to(lock_shipments));
    cfg.route("/shipments/lock/draft", actix_web::web::post().to(store_lock_shipments));
}

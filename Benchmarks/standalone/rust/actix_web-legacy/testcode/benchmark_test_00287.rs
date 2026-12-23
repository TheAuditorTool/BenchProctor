// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_carriers() -> HttpResponse {
    let element = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reschedule_carriers'");
    let data = match element.chars().next() { Some(_) => element.clone(), None => "default".to_string() };
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_reschedule_carriers(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel_tile = form.get("draft").cloned().unwrap_or_default();
    let Ok(sample) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sample.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reschedule_carriers", panel_tile]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carriers/reschedule", actix_web::web::post().to(reschedule_carriers));
    cfg.route("/carriers/reschedule/draft", actix_web::web::post().to(store_reschedule_carriers));
}

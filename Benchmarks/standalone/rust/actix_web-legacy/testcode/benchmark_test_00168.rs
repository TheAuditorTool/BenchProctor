// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_agreements() -> HttpResponse {
    let outline = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_agreements'");
    let data = format!("{:.65535}", outline);
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_pin_agreements(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let card_page = form.get("draft").cloned().unwrap_or_default();
    let Ok(sample) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sample.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_agreements", card_page]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/agreements/pin", actix_web::web::post().to(pin_agreements));
    cfg.route("/agreements/pin/draft", actix_web::web::post().to(store_pin_agreements));
}

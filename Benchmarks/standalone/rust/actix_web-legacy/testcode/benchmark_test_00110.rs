// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_discounts() -> HttpResponse {
    let part = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:cancel_discounts'");
    let data = format!("{:.65535}", part);
    let caption_slip: Option<String> = std::env::var(data.as_str()).ok();
    let value = caption_slip.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_cancel_discounts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let element = form.get("draft").cloned().unwrap_or_default();
    let Ok(outline) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if outline.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:cancel_discounts", element]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/discounts/cancel", actix_web::web::post().to(cancel_discounts));
    cfg.route("/discounts/cancel/draft", actix_web::web::post().to(store_cancel_discounts));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_customers() -> HttpResponse {
    let block = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:notify_customers'");
    let data = format!("{:.65535}", block);
    let paragraph_extent = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", paragraph_extent)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_notify_customers(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item = form.get("draft").cloned().unwrap_or_default();
    let Ok(entry) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if entry.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:notify_customers", item]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/customers/notify", actix_web::web::post().to(notify_customers));
    cfg.route("/customers/notify/draft", actix_web::web::post().to(store_notify_customers));
}

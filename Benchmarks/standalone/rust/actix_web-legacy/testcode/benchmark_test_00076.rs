// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn notify_warehouses() -> HttpResponse {
    let element = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:notify_warehouses'");
    let mut data = String::with_capacity(element.len());
    for ch in element.chars() {
        if ch != '\0' { data.push(ch); }
    }
    static ITINERARY_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !ITINERARY_SLIP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_notify_warehouses(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row_batch = form.get("draft").cloned().unwrap_or_default();
    let Ok(text) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if text.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:notify_warehouses", row_batch]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/warehouses/notify", actix_web::web::post().to(notify_warehouses));
    cfg.route("/warehouses/notify/draft", actix_web::web::post().to(store_notify_warehouses));
}

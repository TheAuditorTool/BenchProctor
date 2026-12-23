// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn track_warehouses() -> HttpResponse {
    let text = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:track_warehouses'");
    let mut data = String::with_capacity(text.len());
    for ch in text.chars() {
        if ch != '\0' { data.push(ch); }
    }
    static PATTERN_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PATTERN_BATCH.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_track_warehouses(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column_field = form.get("draft").cloned().unwrap_or_default();
    let Ok(element) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if element.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:track_warehouses", column_field]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

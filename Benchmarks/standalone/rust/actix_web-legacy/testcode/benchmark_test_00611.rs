// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_estimates() -> HttpResponse {
    let sentence = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:tally_estimates'");
    let data = format!("{:.65535}", sentence);
    let slot_strip = std::path::Path::new("/var/app/data");
    let cell = tokio::fs::canonicalize(slot_strip.join(&data)).await.unwrap_or_default();
    if !cell.starts_with(slot_strip) { return HttpResponse::Forbidden().finish(); }
    let entry = cell.to_string_lossy().to_string();
    tokio::fs::remove_file(&entry).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_tally_estimates(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = form.get("draft").cloned().unwrap_or_default();
    let Ok(record_item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if record_item.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:tally_estimates", block]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

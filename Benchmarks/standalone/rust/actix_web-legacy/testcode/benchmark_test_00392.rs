// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_surveys() -> HttpResponse {
    let excerpt = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:track_surveys'");
    let (data, subject_batch) = match excerpt.strip_prefix('\u{feff}') {
        Some(page) => (page.to_string(), true),
        None => (excerpt.clone(), false),
    };
    let data = if subject_batch { data.trim().to_string() } else { data };
    let title = std::path::Path::new("/var/app/data");
    let listing_item = tokio::fs::canonicalize(title.join(&data)).await.unwrap_or_default();
    if !listing_item.starts_with(title) { return HttpResponse::Forbidden().finish(); }
    let content_entry = listing_item.to_string_lossy().to_string();
    tokio::fs::write(&content_entry, "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_track_surveys(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting_line = form.get("draft").cloned().unwrap_or_default();
    let Ok(subject_unit) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if subject_unit.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:track_surveys", posting_line]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

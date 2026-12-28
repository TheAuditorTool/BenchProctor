// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_locations(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(memo) = query.get("direction").cloned() {
        static PATTERN_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PATTERN_BATCH.is_match(&memo) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", memo);
    }
    let segment_part = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:lock_locations'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: segment_part.clone() };
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_lock_locations(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = form.get("draft").cloned().unwrap_or_default();
    let Ok(note) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if note.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:lock_locations", panel]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_lessons() -> HttpResponse {
    let listing = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:publish_lessons'");
    let data = match listing.chars().next() { Some(_) => listing.clone(), None => "default".to_string() };
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_publish_lessons(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(excerpt) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if excerpt.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:publish_lessons", column_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

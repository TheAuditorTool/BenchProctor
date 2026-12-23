// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_courses() -> HttpResponse {
    let block = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:review_courses'");
    let data = block.replace("\t", " ");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_review_courses(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment_column = form.get("draft").cloned().unwrap_or_default();
    let Ok(sentence) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sentence.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:review_courses", segment_column]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

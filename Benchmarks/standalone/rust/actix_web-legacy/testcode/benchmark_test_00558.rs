// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_timesheets() -> HttpResponse {
    let block = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:plan_timesheets'");
    let data = block.replace("\t", " ");
    static CANVAS_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !CANVAS_LINE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_plan_timesheets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(cell) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if cell.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:plan_timesheets", item_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

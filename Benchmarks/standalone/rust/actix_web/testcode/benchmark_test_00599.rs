// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_jobs() -> HttpResponse {
    let excerpt = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:hold_jobs'");
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", excerpt).ok();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_hold_jobs(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block_row = form.get("draft").cloned().unwrap_or_default();
    let Ok(title) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if title.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:hold_jobs", block_row]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/jobs/hold", actix_web::web::post().to(hold_jobs));
    cfg.route("/jobs/hold/draft", actix_web::web::post().to(store_hold_jobs));
}

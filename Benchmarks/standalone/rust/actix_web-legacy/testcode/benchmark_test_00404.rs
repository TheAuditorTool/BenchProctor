// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_budgets(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let paragraph = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:merge_budgets'");
    let data = paragraph.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let row_block = query.get("scale").cloned().unwrap_or_default();
    let segment = row_block.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("scale set to {}", segment);
    static ASSORTMENT_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ASSORTMENT_LINE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_merge_budgets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = form.get("draft").cloned().unwrap_or_default();
    let Ok(sheet) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sheet.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:merge_budgets", title]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/budgets/merge", actix_web::web::post().to(merge_budgets));
    cfg.route("/budgets/merge/draft", actix_web::web::post().to(store_merge_budgets));
}

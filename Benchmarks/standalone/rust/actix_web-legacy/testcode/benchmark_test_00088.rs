// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_expenses(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_expenses'");
    let data = cell.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let sheet_batch = query.get("scale").cloned().unwrap_or_default();
    let sheet = sheet_batch.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("scale set to {}", sheet);
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_settle_expenses(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let paragraph = form.get("draft").cloned().unwrap_or_default();
    let Ok(summary) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if summary.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_expenses", paragraph]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

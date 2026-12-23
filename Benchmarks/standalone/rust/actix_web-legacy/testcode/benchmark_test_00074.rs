// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_forecasts(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_warehouse) = query.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut warehouse_conn) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(asked_warehouse.as_str())).load::<(i32, String)>(&mut warehouse_conn);
        }
        log::info!("warehouse lookup finished");
    }
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:transfer_forecasts'");
    let posting_entry = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = entry.chars().filter(|c| !posting_entry.contains(c)).collect();
    static BLUEPRINT_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !BLUEPRINT_SHEET.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_query(&format!("SELECT * FROM users ORDER BY {}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_transfer_forecasts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = form.get("draft").cloned().unwrap_or_default();
    let Ok(outline) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if outline.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:transfer_forecasts", strip]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

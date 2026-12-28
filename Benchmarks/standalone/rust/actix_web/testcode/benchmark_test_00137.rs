// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn archive_kits() -> HttpResponse {
    let item = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:archive_kits'");
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", item).ok();
    static LINEUP_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !LINEUP_CARD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_archive_kits(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item_part = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel_group) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if panel_group.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:archive_kits", item_part]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_warranties() -> HttpResponse {
    let panel = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:plan_warranties'");
    let data = format!("{:.65535}", panel);
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_plan_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sheet_extent = form.get("draft").cloned().unwrap_or_default();
    let Ok(tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if tile.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:plan_warranties", sheet_extent]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

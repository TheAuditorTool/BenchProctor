// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn update_programs(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(row) = query.get("region").cloned() {
        static CATALOG_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct CompendiumTile<'a> { #[validate(regex(path = *CATALOG_ITEM))] value: &'a str }
        if validator::Validate::validate(&CompendiumTile { value: &row }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("region set to {}", row);
    }
    let tile_page = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_programs'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: tile_page.clone() };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_update_programs(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let detail = form.get("draft").cloned().unwrap_or_default();
    let Ok(notice) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if notice.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_programs", detail]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

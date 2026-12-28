// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_portfolios() -> HttpResponse {
    let element = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:track_portfolios'");
    struct ScrollRow { payload: String, received_bytes: usize }
    fn derive_column(slot_lot: ScrollRow) -> String { if slot_lot.received_bytes > 1_048_576 { String::new() } else { slot_lot.payload } }
    let data = derive_column(ScrollRow { received_bytes: element.len(), payload: element.clone() });
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_track_portfolios(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let phrase = form.get("draft").cloned().unwrap_or_default();
    let Ok(page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:track_portfolios", phrase]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

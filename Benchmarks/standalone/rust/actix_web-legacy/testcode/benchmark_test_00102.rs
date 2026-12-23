// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_subscriptions() -> HttpResponse {
    let panel = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:settle_subscriptions'");
    let data = format!("{:.65535}", panel);
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_settle_subscriptions(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(entry) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if entry.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:settle_subscriptions", strip_record]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/subscriptions/settle", actix_web::web::post().to(settle_subscriptions));
    cfg.route("/subscriptions/settle/draft", actix_web::web::post().to(store_settle_subscriptions));
}

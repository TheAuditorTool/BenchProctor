// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_benefits(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let entry = query.get("subtitle").cloned().unwrap_or_default();
    let passage_card = html_escape::encode_text(&entry).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", passage_card));
    let sentence = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:extend_benefits'");
    let data = sentence.replace("\t", " ");
    static PALETTE_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !PALETTE_STACK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub async fn store_extend_benefits(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = form.get("draft").cloned().unwrap_or_default();
    let Ok(excerpt_page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if excerpt_page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:extend_benefits", slot]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/extend", actix_web::web::post().to(extend_benefits));
    cfg.route("/benefits/extend/draft", actix_web::web::post().to(store_extend_benefits));
}

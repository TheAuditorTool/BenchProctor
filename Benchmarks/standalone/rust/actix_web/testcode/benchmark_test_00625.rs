// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_terms() -> HttpResponse {
    let element = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reconcile_terms'");
    let data = element.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(at) = data.find('@') {
        let mail_domain = &data[at + 1..];
        let _ = mail_domain;
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_reconcile_terms(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel_row = form.get("draft").cloned().unwrap_or_default();
    let Ok(item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if item.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reconcile_terms", panel_row]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/terms/reconcile", actix_web::web::post().to(reconcile_terms));
    cfg.route("/terms/reconcile/draft", actix_web::web::post().to(store_reconcile_terms));
}

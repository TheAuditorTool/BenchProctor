// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_tasks() -> HttpResponse {
    let posting = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:confirm_tasks'");
    fn resolve_group(snapshot_panel: String) -> String { snapshot_panel.trim().to_string() }
    let data = resolve_group(posting.clone());
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}

pub async fn store_confirm_tasks(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = form.get("draft").cloned().unwrap_or_default();
    let Ok(memo) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if memo.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:confirm_tasks", content]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn duplicate_batches(req: HttpRequest) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let fragment = actix_web::cookie::Cookie::build("theme", asked_theme.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let heading_block = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:duplicate_batches'");
    let data = heading_block.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(fragment).json(serde_json::json!({"stored": true}))
}

pub async fn store_duplicate_batches(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let text = form.get("draft").cloned().unwrap_or_default();
    let Ok(slot) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if slot.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:duplicate_batches", text]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

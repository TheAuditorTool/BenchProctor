// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_fleets() -> HttpResponse {
    let fragment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:create_fleets'");
    let data = fragment.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_create_fleets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent_sheet = form.get("draft").cloned().unwrap_or_default();
    let Ok(page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:create_fleets", extent_sheet]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

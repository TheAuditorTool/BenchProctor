// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_guests() -> HttpResponse {
    let fragment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:lock_guests'");
    let data = fragment.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare("SELECT * FROM users WHERE name = ?1") else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists(rusqlite::params![data]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_lock_guests(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let excerpt_entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(strip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if strip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:lock_guests", excerpt_entry]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

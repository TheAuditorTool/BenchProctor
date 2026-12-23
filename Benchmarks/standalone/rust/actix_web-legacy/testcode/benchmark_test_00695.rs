// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_departments() -> HttpResponse {
    let part = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:price_departments'");
    let data = match part.chars().next() { Some(_) => part.clone(), None => "default".to_string() };
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_price_departments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark_entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(element) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if element.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:price_departments", remark_entry]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

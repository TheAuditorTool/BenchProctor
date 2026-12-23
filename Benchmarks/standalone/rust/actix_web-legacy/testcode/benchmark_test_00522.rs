// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_quotes(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let piece = query.get("expanded").cloned().unwrap_or_default();
    let text_line = matches!(piece.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("expanded={}", text_line));
    let column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:estimate_quotes'");
    let (data, topic) = match column.strip_prefix('\u{feff}') {
        Some(tile) => (tile.to_string(), true),
        None => (column.clone(), false),
    };
    let data = if topic { data.trim().to_string() } else { data };
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_estimate_quotes(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let heading_card = form.get("draft").cloned().unwrap_or_default();
    let Ok(chunk) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if chunk.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:estimate_quotes", heading_card]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

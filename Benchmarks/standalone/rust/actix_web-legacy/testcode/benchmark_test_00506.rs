// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let detail = query.get("expanded").cloned().unwrap_or_default();
    let paragraph_block = matches!(detail.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("expanded={}", paragraph_block));
    let piece = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:list_segments'");
    let (data, chunk) = match piece.strip_prefix('\u{feff}') {
        Some(topic) => (topic.to_string(), true),
        None => (piece.clone(), false),
    };
    let data = if chunk { data.trim().to_string() } else { data };
    static CANVAS_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !CANVAS_PIECE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_list_segments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let tile_card = form.get("draft").cloned().unwrap_or_default();
    let Ok(tile) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if tile.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:list_segments", tile_card]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

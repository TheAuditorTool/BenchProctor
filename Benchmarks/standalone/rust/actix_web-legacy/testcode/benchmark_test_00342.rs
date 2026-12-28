// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_positions(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_section) = query.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("section set to {}", section_destination);
    }
    let caption = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:submit_positions'");
    let data: String = caption.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| caption.clone());
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

pub async fn store_submit_positions(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let tile_row = form.get("draft").cloned().unwrap_or_default();
    let Ok(sample) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sample.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:submit_positions", tile_row]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

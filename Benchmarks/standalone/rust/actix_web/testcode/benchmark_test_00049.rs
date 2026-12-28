// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_coupons(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:close_coupons'");
    let (data, card_batch) = match passage.strip_prefix('\u{feff}') {
        Some(cell) => (cell.to_string(), true),
        None => (passage.clone(), false),
    };
    let data = if card_batch { data.trim().to_string() } else { data };
    let posting = query.get("ratio").cloned().unwrap_or_default();
    let notice = posting.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", notice);
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_close_coupons(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft_group = form.get("draft").cloned().unwrap_or_default();
    let Ok(field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if field.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:close_coupons", draft_group]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

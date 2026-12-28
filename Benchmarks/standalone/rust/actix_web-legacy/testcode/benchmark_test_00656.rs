// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_vehicles() -> HttpResponse {
    let block = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:cancel_vehicles'");
    let data: String = block.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| block.clone());
    let item_field = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), item_field.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_cancel_vehicles(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let caption = form.get("draft").cloned().unwrap_or_default();
    let Ok(posting_panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if posting_panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:cancel_vehicles", caption]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

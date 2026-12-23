// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_surveys(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(title) = query.get("sku").cloned() {
        if let Ok(heading_panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = heading_panel.query_row("SELECT id, name FROM products WHERE sku = :name", rusqlite::named_params! { ":name": title }, |listing| listing.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let quote = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut data = String::with_capacity(quote.len());
    for item_stack in quote.chars() {
        if item_stack != '\0' { data.push(item_stack); }
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |row| row.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

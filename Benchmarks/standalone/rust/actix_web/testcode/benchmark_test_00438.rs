// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_appointments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(item) = query.get("sku").cloned() {
        if let Ok(item_stack) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = item_stack.query_row("SELECT id, name FROM products WHERE sku = :name", rusqlite::named_params! { ":name": item }, |title| title.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let field = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut data = String::with_capacity(field.len());
    for listing in field.chars() {
        if listing != '\0' { data.push(listing); }
    }
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |row| row.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/appointments/pin", actix_web::web::post().to(pin_appointments));
}

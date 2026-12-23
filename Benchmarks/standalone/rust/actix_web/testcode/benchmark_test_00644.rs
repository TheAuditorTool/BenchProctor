// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_addresses(path_id: web::Path<String>) -> HttpResponse {
    let quote = path_id.into_inner();
    let mut data = String::with_capacity(quote.len());
    for quote_lot in quote.chars() {
        if quote_lot != '\0' { data.push(quote_lot); }
    }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_bids(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let mut data = String::with_capacity(path_value.len());
    for ch in path_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        if let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) {
            let _ = _stmt.exists([]);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

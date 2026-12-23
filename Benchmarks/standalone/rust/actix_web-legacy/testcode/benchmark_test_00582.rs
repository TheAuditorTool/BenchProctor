// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_loans(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let entry = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = if entry.len() <= 65_536 { entry.clone() } else { entry.chars().take(65_536).collect() };
    let phrase_slip = query.get("offset").cloned().unwrap_or_default();
    let heading = phrase_slip.parse::<i64>().unwrap_or(0).to_string();
    log::info!("offset set to {}", heading);
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

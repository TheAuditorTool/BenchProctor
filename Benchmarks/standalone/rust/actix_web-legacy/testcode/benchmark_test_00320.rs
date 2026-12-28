// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_workorders(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = query.get("id").cloned().unwrap_or_default();
    let data = urlencoding::decode(&content).unwrap_or_default().to_string();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id = {}", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_allocations(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = form.get("field").cloned().unwrap_or_default();
    let data = title.replace("\t", " ");
    let quote_stack = data.parse::<i64>().unwrap_or(0).to_string();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id = {}", quote_stack), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

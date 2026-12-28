// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn assign_discounts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let data = content.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(section_block) = query.get("brand").cloned() {
        if let Ok(sheet) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = sheet.execute("INSERT INTO logs (data) VALUES (?1)", rusqlite::params![section_block]);
        }
        log::info!("brand lookup finished");
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

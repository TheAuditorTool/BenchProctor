// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/assets/split")]
pub async fn split_assets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(panel) = query.get("brand").cloned() {
        if let Ok(clause_item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = clause_item.execute("INSERT INTO logs (data) VALUES (?1)", rusqlite::params![panel]);
        }
        log::info!("brand lookup finished");
    }
    let row = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let (data, had_bom) = match row.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (row.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

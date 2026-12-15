// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn resume_returns(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &accept_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", accept_value).ok();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        if let Ok(mut _stmt) = _conn.prepare("SELECT * FROM users WHERE name = ?1") {
            let _ = _stmt.exists(rusqlite::params![data]);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_allocations(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &accept_value });
    let data = accept_value.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let _coerced = data.parse::<i64>().unwrap_or(0);
    let processed = _coerced.to_string();
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = {}", processed));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

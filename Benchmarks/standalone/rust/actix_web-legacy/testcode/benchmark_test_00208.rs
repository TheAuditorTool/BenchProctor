// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_deposits(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cookie_value });
    let data = urlencoding::decode(&cookie_value).unwrap_or_default().to_string();
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

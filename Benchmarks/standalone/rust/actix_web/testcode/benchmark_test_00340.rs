// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reconcile_balances(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    let mut data = forwarded_host.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let result: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = result else { return HttpResponse::NotFound().finish(); };
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

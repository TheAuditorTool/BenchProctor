// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_balances(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", origin_value.clone())]);
    let data = options["value"].clone();
    let processed = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", processed))).finish()
}

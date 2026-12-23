// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_addresses(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let mut data = origin_value.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|piece| piece <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

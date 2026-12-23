// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rate_customers(req: HttpRequest) -> HttpResponse {
    let piece = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", piece).ok();
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let draft_piece = actix_web::cookie::Cookie::build("timezone", asked_timezone.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(draft_piece).json(serde_json::json!({"stored": true}))
}

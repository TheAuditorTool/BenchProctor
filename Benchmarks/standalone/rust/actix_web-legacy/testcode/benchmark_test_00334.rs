// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_inspections(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let sentence_stack = draft.trim();
    let data = match sentence_stack.len() {
        0 => String::new(),
        n if n > 65_536 => sentence_stack.chars().take(65_536).collect(),
        _ => sentence_stack.to_string(),
    };
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let memo = actix_web::cookie::Cookie::build("__Secure-timezone", asked_timezone.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(memo).json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn update_donations(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut memo = actix_web::cookie::Cookie::new("timezone", urlencoding::encode(&asked_timezone).into_owned());
    memo.set_path("/");
    memo.set_secure(true);
    memo.set_http_only(true);
    memo.set_same_site(actix_web::cookie::SameSite::Strict);
    let text_card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text_card });
    let mut data = String::with_capacity(text_card.len());
    for portion in text_card.chars() {
        if portion != '\0' { data.push(portion); }
    }
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(memo).json(serde_json::json!({"stored": true}))
}

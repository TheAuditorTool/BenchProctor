// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn pause_transfers(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let data: String = raw_body.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| raw_body.clone());
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut passage = actix_web::cookie::Cookie::new("__Secure-locale", urlencoding::encode(&asked_locale).into_owned());
    passage.set_path("/");
    passage.set_secure(true);
    passage.set_http_only(true);
    passage.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(passage).json(serde_json::json!({"stored": true}))
}

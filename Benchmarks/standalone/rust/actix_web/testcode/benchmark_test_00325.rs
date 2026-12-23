// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/facilities/confirm")]
pub async fn confirm_facilities(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let listing = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut locale_session_cookie = actix_web::cookie::Cookie::new("__Host-locale", urlencoding::encode(&asked_locale).into_owned());
    locale_session_cookie.set_path("/");
    locale_session_cookie.set_secure(true);
    locale_session_cookie.set_http_only(true);
    locale_session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    let mut session_cookie = actix_web::cookie::Cookie::new("session", urlencoding::encode(&listing).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(locale_session_cookie).json(serde_json::json!({"stored": true}))
}

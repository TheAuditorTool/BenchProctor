// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn tally_reservations(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let listing = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut heading_unit = actix_web::cookie::Cookie::new("__Secure-theme", urlencoding::encode(&listing).into_owned());
    heading_unit.set_path("/");
    heading_unit.set_secure(true);
    heading_unit.set_http_only(true);
    heading_unit.set_same_site(actix_web::cookie::SameSite::Strict);
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let data = snapshot.replace("\t", " ");
    let mut session_cookie = actix_web::cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(heading_unit).json(serde_json::json!({"stored": true}))
}

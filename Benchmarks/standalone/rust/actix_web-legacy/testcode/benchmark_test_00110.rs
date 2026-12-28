// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/partners/confirm")]
pub async fn confirm_partners(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut content = actix_web::cookie::Cookie::new("timezone", urlencoding::encode(&asked_timezone).into_owned());
    content.set_path("/");
    content.set_secure(true);
    content.set_http_only(true);
    content.set_same_site(actix_web::cookie::SameSite::Strict);
    let snapshot_page = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot_page });
    let mut data = String::with_capacity(snapshot_page.len());
    for posting in snapshot_page.chars() {
        if posting != '\0' { data.push(posting); }
    }
    let mut session_cookie = actix_web::cookie::Cookie::new("__Host-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(actix_web::cookie::SameSite::Strict);
    HttpResponse::Ok().cookie(session_cookie).cookie(content).json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn show_coupons(req: HttpRequest) -> HttpResponse {
    let slot = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(theme_session_cookie) = actix_web::cookie::Cookie::parse(format!("theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme))) else { return HttpResponse::BadRequest().finish(); };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&slot))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(theme_session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/coupons/show", actix_web::web::post().to(show_coupons));
}

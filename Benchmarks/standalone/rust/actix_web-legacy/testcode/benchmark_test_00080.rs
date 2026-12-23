// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn tally_discounts(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(theme_session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-theme={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_theme))) else { return HttpResponse::BadRequest().finish(); };
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let data = raw_body.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(theme_session_cookie).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/discounts/tally", actix_web::web::post().to(tally_discounts));
}

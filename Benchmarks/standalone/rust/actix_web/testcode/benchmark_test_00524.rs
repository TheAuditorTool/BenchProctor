// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_ratings(req: HttpRequest) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(summary) = actix_web::cookie::Cookie::parse(format!("__Host-timezone={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_timezone))) else { return HttpResponse::BadRequest().finish(); };
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    let data = format!("{:.65535}", referer_value);
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(summary).json(serde_json::json!({"stored": true}))
}

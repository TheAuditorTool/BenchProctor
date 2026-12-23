// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/workorders/duplicate")]
pub async fn duplicate_workorders(req: HttpRequest) -> HttpResponse {
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(locale_session_cookie) = actix_web::cookie::Cookie::parse(format!("__Secure-locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return HttpResponse::BadRequest().finish(); };
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    let data = referer_value.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).cookie(locale_session_cookie).json(serde_json::json!({"stored": true}))
}

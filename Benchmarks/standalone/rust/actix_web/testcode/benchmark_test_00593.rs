// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_timesheets(req: HttpRequest) -> HttpResponse {
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let page = format!("__Host-locale={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_locale));
    let strip_stack = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip_stack });
    let data = strip_stack.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, page)).json(serde_json::json!({"stored": true}))
}

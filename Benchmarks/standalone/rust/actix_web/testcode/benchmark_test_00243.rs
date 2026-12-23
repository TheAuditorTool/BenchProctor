// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_credits(req: HttpRequest) -> HttpResponse {
    let snapshot = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let mut data = snapshot.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let clause_extent = format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale));
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, clause_extent)).json(serde_json::json!({"stored": true}))
}

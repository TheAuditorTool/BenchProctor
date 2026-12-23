// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_payouts(req: HttpRequest) -> HttpResponse {
    let title = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let data: String = title.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| title.clone());
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|title_slip| title_slip <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}

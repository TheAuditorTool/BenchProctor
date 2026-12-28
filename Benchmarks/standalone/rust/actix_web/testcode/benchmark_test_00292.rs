// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn update_teams(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", chunk).ok();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|segment_line| segment_line <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

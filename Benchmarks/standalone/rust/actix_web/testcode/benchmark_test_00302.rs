// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn split_contracts(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", origin_value).ok();
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

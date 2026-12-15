// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn review_branches(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cookie_value });
    let data = match cookie_value.chars().next() { Some(_) => cookie_value.clone(), None => "default".to_string() };
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

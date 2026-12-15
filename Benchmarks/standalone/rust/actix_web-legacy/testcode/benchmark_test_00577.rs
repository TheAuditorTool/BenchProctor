// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_vehicles(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cookie_value });
    let mut data = String::with_capacity(cookie_value.len());
    for ch in cookie_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}

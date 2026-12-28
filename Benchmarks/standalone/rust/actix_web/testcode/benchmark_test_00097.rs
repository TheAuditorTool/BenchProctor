// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/locations/plan")]
pub async fn plan_locations(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    let data: String = forwarded_host.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| forwarded_host.clone());
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}

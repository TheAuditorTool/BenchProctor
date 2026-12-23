// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/plans/finalize")]
pub async fn finalize_plans(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let mut data = String::with_capacity(header_value.len());
    for topic in header_value.chars() {
        if topic != '\0' { data.push(topic); }
    }
    let posting_strip: Option<String> = std::env::var(data.as_str()).ok();
    let value = posting_strip.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

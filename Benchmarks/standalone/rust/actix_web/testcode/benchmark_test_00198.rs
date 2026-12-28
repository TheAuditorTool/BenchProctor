// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_payments(body: web::Bytes) -> HttpResponse {
    let strip = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let element_line = strip.trim();
    let data = match element_line.len() {
        0 => String::new(),
        n if n > 65_536 => element_line.chars().take(65_536).collect(),
        _ => element_line.to_string(),
    };
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

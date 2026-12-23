// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_milestones(body: web::Bytes) -> HttpResponse {
    let extent = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data: String = extent.chars().take(1_048_576).collect();
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}

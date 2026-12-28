// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_packages(body: web::Bytes) -> HttpResponse {
    let part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    use md5::Digest;
    let _ = md5::Md5::digest(part.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

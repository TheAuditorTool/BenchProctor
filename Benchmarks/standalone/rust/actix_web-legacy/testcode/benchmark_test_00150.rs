// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_addresses(body: web::Bytes) -> HttpResponse {
    let item = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", item).ok();
    let mut sample_item = fastrand::Rng::new();
    let _token = sample_item.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

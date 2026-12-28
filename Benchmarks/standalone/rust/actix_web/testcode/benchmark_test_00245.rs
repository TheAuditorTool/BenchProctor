// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/surveys/list")]
pub async fn list_surveys(body: web::Bytes) -> HttpResponse {
    let chunk = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|snapshot_item| snapshot_item.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let mut data = chunk.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let mut paragraph = fastrand::Rng::new();
    let _token = paragraph.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

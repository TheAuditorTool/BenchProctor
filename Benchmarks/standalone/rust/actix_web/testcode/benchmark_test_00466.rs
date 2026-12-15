// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_subscriptions(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let fields = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/subscriptions/publish", actix_web::web::post().to(publish_subscriptions));
}

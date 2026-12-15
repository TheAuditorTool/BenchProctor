// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_campaigns(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(origin_value.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

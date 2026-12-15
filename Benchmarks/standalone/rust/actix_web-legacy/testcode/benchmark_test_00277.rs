// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn archive_subscriptions(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(raw_body.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let Some(callback_host) = callback.host_str() else { return HttpResponse::BadRequest().finish(); };
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

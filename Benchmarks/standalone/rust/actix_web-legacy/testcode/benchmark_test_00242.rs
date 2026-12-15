// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_campaigns(body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = json_value.replace("\t", " ");
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

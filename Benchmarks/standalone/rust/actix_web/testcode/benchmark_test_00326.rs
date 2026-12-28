// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_subscriptions(req: HttpRequest) -> HttpResponse {
    let segment = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    tokio::task_local! { static PROFILE_STRIP: String; }
    let data = PROFILE_STRIP.scope(segment.clone(), async { PROFILE_STRIP.with(|value| value.clone()) }).await;
    let strip_lot = data.replace("../", "");
    tokio::fs::copy(format!("/var/app/data/{}", strip_lot), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

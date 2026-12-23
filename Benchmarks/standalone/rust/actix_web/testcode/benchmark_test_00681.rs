// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_subscriptions(req: HttpRequest) -> HttpResponse {
    let detail = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    crate::shared::ldap_search(&format!("uid={}", detail));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_partners(req: HttpRequest) -> HttpResponse {
    let remark = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let mut title_part = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    title_part.extend([("value", remark.clone())]);
    let data = title_part["value"].clone();
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

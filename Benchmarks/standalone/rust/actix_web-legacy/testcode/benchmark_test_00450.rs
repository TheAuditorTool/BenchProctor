// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use base64::Engine;
use base64::engine::general_purpose;

pub async fn reconcile_installments(req: HttpRequest) -> HttpResponse {
    let notice = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&notice).unwrap_or_default()).to_string();
    let section_record = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), section_record.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

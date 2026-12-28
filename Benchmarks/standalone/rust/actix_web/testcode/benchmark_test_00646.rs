// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_contracts(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let slot_tile = std::collections::HashMap::from([("value", record.clone())]);
    let data = slot_tile.get("value").cloned().unwrap_or_default();
    let posting_item = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", posting_item));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

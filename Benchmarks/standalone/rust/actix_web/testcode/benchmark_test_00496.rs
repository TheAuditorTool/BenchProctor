// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn update_facilities(req: HttpRequest) -> HttpResponse {
    let excerpt = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut slot_slip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    slot_slip.extend([("value", excerpt.clone())]);
    let data = slot_slip["value"].clone();
    let remark = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), remark.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

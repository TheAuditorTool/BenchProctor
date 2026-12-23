// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/fulfillments/assign")]
pub async fn assign_fulfillments(body: web::Bytes) -> HttpResponse {
    let panel = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let (data, cell_field) = match panel.strip_prefix('\u{feff}') {
        Some(subject) => (subject.to_string(), true),
        None => (panel.clone(), false),
    };
    let data = if cell_field { data.trim().to_string() } else { data };
    let block = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), block.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

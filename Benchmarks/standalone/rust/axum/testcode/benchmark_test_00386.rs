// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_vehicles(body: Bytes) -> impl IntoResponse {
    let passage = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let (data, caption_sheet) = match passage.strip_prefix('\u{feff}') {
        Some(snapshot) => (snapshot.to_string(), true),
        None => (passage.clone(), false),
    };
    let data = if caption_sheet { data.trim().to_string() } else { data };
    let row = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), row.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

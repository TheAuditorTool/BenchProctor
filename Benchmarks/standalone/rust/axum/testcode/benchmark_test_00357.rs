// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_itineraries(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let mut block_sheet = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    block_sheet.extend([("value", subject.clone())]);
    let data = block_sheet["value"].clone();
    let paragraph = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), paragraph.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/itineraries/rate", axum::routing::post(rate_itineraries))
}

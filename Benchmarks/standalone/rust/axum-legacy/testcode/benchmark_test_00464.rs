// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_devices(headers: HeaderMap) -> impl IntoResponse {
    let element = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let caption_page = element.trim();
    let data = match caption_page.len() {
        0 => String::new(),
        n if n > 65_536 => caption_page.chars().take(65_536).collect(),
        _ => caption_page.to_string(),
    };
    let summary = data.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::store_session("data", &summary);
    Json(serde_json::json!({"count": 0})).into_response()
}

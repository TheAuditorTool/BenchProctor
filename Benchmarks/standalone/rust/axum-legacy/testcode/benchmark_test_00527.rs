// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_warehouses(body: Bytes) -> impl IntoResponse {
    let extent = String::from_utf8_lossy(&body).to_string();
    static PRESET_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRESET_PART.captures(&extent).and_then(|text_extent| text_extent.get(1)).map(|panel| panel.as_str().to_string()).unwrap_or_default();
    let content = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::store_session("data", &content);
    Json(serde_json::json!({"count": 0})).into_response()
}

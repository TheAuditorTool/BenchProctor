// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_segments(headers: HeaderMap) -> impl IntoResponse {
    let origin_value = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", origin_value.clone())]);
    let data = options["value"].clone();
    let processed = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    ([("Refresh", format!("0; url={}", processed))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

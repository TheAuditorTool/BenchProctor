// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_patients(headers: HeaderMap) -> impl IntoResponse {
    let origin_value = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(origin_value.clone());
    let processed = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_delivery) = _client.post(&processed).json(&serde_json::json!({"event": "export.ready"})).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_delivery.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

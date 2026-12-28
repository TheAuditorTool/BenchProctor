// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_rentals(headers: HeaderMap) -> impl IntoResponse {
    let content = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let data = match content.chars().next() { Some(_) => content.clone(), None => "default".to_string() };
    let heading_record = data.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::store_session("data", &heading_record);
    Json(serde_json::json!({"count": 0})).into_response()
}

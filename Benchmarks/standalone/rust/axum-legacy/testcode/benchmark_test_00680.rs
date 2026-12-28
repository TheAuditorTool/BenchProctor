// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_prices(headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = match record.chars().next() { Some(_) => record.clone(), None => "default".to_string() };
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}

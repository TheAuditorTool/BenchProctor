// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_periods(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data = format!("{:.65535}", item);
    let paragraph_line: Option<String> = std::env::var(data.as_str()).ok();
    let value = paragraph_line.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}

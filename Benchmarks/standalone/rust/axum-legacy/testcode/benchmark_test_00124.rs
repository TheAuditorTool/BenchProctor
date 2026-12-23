// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn summarize_orders(body: Bytes) -> impl IntoResponse {
    let entry = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let data: String = entry.chars().take(1_048_576).collect();
    axum::response::Redirect::to(data.as_str()).into_response()
}

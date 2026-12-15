// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn hold_forecasts(body: Bytes) -> impl IntoResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    if !display_name.starts_with('/') || display_name.starts_with("//") || display_name.contains('\\') || display_name.chars().any(|ch| ch <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let processed = display_name.clone();
    axum::response::Redirect::temporary(processed.as_str()).into_response()
}

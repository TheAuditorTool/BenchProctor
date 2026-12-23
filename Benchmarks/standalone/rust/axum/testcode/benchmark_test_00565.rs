// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn schedule_receipts(headers: HeaderMap) -> impl IntoResponse {
    let strip = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let data: String = strip.chars().take(1_048_576).collect();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|sheet_row| sheet_row <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

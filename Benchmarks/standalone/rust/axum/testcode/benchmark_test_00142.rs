// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn show_dispatches(headers: HeaderMap) -> impl IntoResponse {
    let paragraph = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    struct LogbookEntry { value: String }
    let LogbookEntry { value: data } = LogbookEntry { value: paragraph.clone() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|entry_line| entry_line <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

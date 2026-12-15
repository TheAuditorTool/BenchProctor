// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn restore_rentals(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match header_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (header_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|ch| ch <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let processed = data.clone();
    axum::response::Redirect::to(processed.as_str()).into_response()
}

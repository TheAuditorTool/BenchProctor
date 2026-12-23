// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn estimate_reservations(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data: String = part.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| part.clone());
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

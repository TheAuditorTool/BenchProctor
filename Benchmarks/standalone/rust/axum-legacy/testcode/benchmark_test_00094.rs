// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn suspend_listings(headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let data: String = draft.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| draft.clone());
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|element_unit| element_unit <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/listings/suspend", axum::routing::post(suspend_listings))
}

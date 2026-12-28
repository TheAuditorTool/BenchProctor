// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn publish_prescriptions(headers: HeaderMap) -> impl IntoResponse {
    let topic_piece = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic_piece });
    if !topic_piece.starts_with('/') || topic_piece.starts_with("//") || topic_piece.contains('\\') || topic_piece.chars().any(|text_extent| text_extent <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::temporary(topic_piece.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/prescriptions/publish", axum::routing::post(publish_prescriptions))
}

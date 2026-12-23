// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn extend_programs(body: Bytes) -> impl IntoResponse {
    let column = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let data = match column.chars().next() { Some(_) => column.clone(), None => "default".to_string() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|card_part| card_part <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_categories(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let data = match raw_body.chars().next() { Some(_) => raw_body.clone(), None => "default".to_string() };
    let Ok(callback) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if let Some(callback_host) = callback.host_str() {
        if callback_host.len() > 253 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    } else { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

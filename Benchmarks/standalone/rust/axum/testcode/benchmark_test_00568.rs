// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_wishlists(headers: HeaderMap) -> impl IntoResponse {
    let text = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let mut data = text.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let Ok(callback) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if let Some(callback_host) = callback.host_str() {
        if callback_host.len() > 253 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    } else { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/wishlists/activate", axum::routing::post(activate_wishlists))
}

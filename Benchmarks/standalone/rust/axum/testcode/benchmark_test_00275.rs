// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    let mut data = tag_header.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let Ok(callback) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/fulfillments/assign", axum::routing::post(assign_fulfillments))
}

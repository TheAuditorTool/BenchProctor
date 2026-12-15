// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn estimate_facilities(headers: HeaderMap) -> impl IntoResponse {
    let origin_value = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(origin_value.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}

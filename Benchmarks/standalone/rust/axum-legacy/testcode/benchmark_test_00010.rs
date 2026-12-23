// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn plan_receipts(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    struct RosterExtent { value: String }
    let RosterExtent { value: data } = RosterExtent { value: column.clone() };
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}

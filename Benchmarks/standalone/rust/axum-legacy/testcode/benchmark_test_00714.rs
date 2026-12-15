// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn restore_locations(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(forwarded_host.clone());
    return axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/locations/restore", axum::routing::post(restore_locations))
}

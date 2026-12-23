// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_articles(headers: HeaderMap) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let detail = format!("__Host-timezone={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_timezone));
    let content_strip = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content_strip });
    let data = content_strip.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, detail)]), Json(serde_json::json!({"count": 0}))).into_response()
}

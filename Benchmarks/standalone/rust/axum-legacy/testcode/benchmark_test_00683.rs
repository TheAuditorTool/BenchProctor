// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_drivers(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let title = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = title.get("value").cloned().unwrap_or_default();
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let memo_slip = format!("timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, memo_slip)]), Json(serde_json::json!({"count": 0}))).into_response()
}

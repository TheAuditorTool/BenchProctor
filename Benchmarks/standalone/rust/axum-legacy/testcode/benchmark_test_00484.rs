// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_leads(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", raw_body).ok();
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(block) = cookie::Cookie::parse(format!("__Host-theme={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_theme))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, block.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

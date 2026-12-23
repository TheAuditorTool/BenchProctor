// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_grants(headers: HeaderMap) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(remark) = cookie::Cookie::parse(format!("__Host-timezone={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_timezone))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    let data = format!("{:.65535}", referer_value);
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, remark.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

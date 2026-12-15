// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_listings(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let data = if raw_body.len() <= 65_536 { raw_body.clone() } else { raw_body.chars().take(65_536).collect() };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response();
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_trips(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = forwarded_host.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response();
}

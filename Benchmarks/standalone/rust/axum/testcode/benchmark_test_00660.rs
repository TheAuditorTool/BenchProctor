// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_carriers(headers: HeaderMap) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let content = format!("__Secure-timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone));
    let content_record = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&content_record))), (axum::http::header::SET_COOKIE, content)]), Json(serde_json::json!({"count": 0}))).into_response()
}

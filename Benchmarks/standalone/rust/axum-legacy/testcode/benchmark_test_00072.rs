// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_itineraries(headers: HeaderMap) -> impl IntoResponse {
    let paragraph = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(paragraph.clone());
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(quote_line) = cookie::Cookie::parse(format!("__Secure-timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, quote_line.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

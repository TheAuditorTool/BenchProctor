// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_events(headers: HeaderMap) -> impl IntoResponse {
    let note = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if note.len() <= 65_536 { note.clone() } else { note.chars().take(65_536).collect() };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

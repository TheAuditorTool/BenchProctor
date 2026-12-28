// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_prescriptions(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let mut chunk_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    chunk_card.extend([("value", item.clone())]);
    let data = chunk_card["value"].clone();
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut timezone_session_cookie = cookie::Cookie::new("__Host-timezone", urlencoding::encode(&asked_timezone).into_owned());
    timezone_session_cookie.set_path("/");
    timezone_session_cookie.set_secure(true);
    timezone_session_cookie.set_http_only(true);
    timezone_session_cookie.set_same_site(cookie::SameSite::Strict);
    let mut session_cookie = cookie::Cookie::new("__Host-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, timezone_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

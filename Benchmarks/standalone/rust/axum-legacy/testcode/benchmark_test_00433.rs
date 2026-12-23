// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_drivers(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let sentence_block = std::collections::HashMap::from([("value", slot.clone())]);
    let data = sentence_block.get("value").cloned().unwrap_or_default();
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(locale_session_cookie) = cookie::Cookie::parse(format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, locale_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

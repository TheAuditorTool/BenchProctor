// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_agreements(headers: HeaderMap) -> impl IntoResponse {
    let block = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, summary_strip) = match block.strip_prefix('\u{feff}') {
        Some(paragraph) => (paragraph.to_string(), true),
        None => (block.clone(), false),
    };
    let data = if summary_strip { data.trim().to_string() } else { data };
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let detail = cookie::Cookie::build(("__Secure-locale", asked_locale.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, detail.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

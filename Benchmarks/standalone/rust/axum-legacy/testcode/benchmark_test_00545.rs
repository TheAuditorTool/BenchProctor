// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_quotes(headers: HeaderMap) -> impl IntoResponse {
    let title = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = title.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let remark_record = cookie::Cookie::build(("__Host-theme", asked_theme.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, remark_record.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

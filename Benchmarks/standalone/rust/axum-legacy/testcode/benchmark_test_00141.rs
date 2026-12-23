// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_suppliers(headers: HeaderMap) -> impl IntoResponse {
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let title = cookie::Cookie::build(("locale", asked_locale.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let sentence_block = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence_block });
    let data = sentence_block.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let _cookie = cookie::Cookie::build(("__Host-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, title.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

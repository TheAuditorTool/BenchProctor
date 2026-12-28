// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_assets(headers: HeaderMap) -> impl IntoResponse {
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut theme_session_cookie = cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    theme_session_cookie.set_path("/");
    theme_session_cookie.set_secure(true);
    theme_session_cookie.set_http_only(true);
    theme_session_cookie.set_same_site(cookie::SameSite::Strict);
    let entry = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", entry).ok();
    let mut session_cookie = cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, theme_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

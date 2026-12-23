// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_segments(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let clause = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut locale_session_cookie = cookie::Cookie::new("__Host-locale", urlencoding::encode(&asked_locale).into_owned());
    locale_session_cookie.set_path("/");
    locale_session_cookie.set_secure(true);
    locale_session_cookie.set_http_only(true);
    locale_session_cookie.set_same_site(cookie::SameSite::Strict);
    let mut session_cookie = cookie::Cookie::new("__Host-session", urlencoding::encode(&clause).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, locale_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

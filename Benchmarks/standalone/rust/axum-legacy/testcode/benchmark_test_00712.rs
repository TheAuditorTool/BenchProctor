// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_campaigns(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = slot.replace("\t", " ");
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut locale_session_cookie = cookie::Cookie::new("locale", urlencoding::encode(&asked_locale).into_owned());
    locale_session_cookie.set_path("/");
    locale_session_cookie.set_secure(true);
    locale_session_cookie.set_http_only(true);
    locale_session_cookie.set_same_site(cookie::SameSite::Strict);
    let mut session_cookie = cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, locale_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

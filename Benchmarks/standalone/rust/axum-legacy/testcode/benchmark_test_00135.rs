// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_shipments(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut timezone_session_cookie = cookie::Cookie::new("timezone", urlencoding::encode(&asked_timezone).into_owned());
    timezone_session_cookie.set_path("/");
    timezone_session_cookie.set_secure(true);
    timezone_session_cookie.set_http_only(true);
    timezone_session_cookie.set_same_site(cookie::SameSite::Strict);
    let note = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let mut data = String::with_capacity(note.len());
    for sheet_piece in note.chars() {
        if sheet_piece != '\0' { data.push(sheet_piece); }
    }
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, timezone_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

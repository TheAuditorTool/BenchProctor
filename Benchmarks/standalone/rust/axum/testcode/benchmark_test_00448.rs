// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_devices(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let segment = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut record_page = cookie::Cookie::new("__Secure-theme", urlencoding::encode(&segment).into_owned());
    record_page.set_path("/");
    record_page.set_secure(true);
    record_page.set_http_only(true);
    record_page.set_same_site(cookie::SameSite::Strict);
    let content = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let data = content.replace("\t", " ");
    let mut session_cookie = cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, record_page.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/devices/archive", axum::routing::post(archive_devices))
}

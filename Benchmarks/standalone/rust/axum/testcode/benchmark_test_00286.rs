// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_departments(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let content = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut listing_panel = cookie::Cookie::new("__Secure-theme", urlencoding::encode(&content).into_owned());
    listing_panel.set_path("/");
    listing_panel.set_secure(true);
    listing_panel.set_http_only(true);
    listing_panel.set_same_site(cookie::SameSite::Strict);
    let remark = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data = remark.replace("\t", " ");
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, listing_panel.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

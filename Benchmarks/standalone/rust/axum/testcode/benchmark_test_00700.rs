// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_contacts(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", subject).ok();
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let snapshot_group = cookie::Cookie::build(("timezone", asked_timezone.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, snapshot_group.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

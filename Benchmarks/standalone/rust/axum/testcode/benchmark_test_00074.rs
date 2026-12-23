// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_deposits(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section });
    let mut data = section.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let field_group = format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, field_group)]), Json(serde_json::json!({"count": 0}))).into_response()
}

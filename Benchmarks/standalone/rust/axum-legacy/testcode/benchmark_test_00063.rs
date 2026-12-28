// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_promotions(headers: HeaderMap) -> impl IntoResponse {
    let card = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let text_field = format!("timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&card))), (axum::http::header::SET_COOKIE, text_field)]), Json(serde_json::json!({"count": 0}))).into_response()
}

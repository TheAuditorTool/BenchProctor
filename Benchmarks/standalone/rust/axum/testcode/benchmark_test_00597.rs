// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_drivers(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let notice = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let (data, content_record) = match notice.strip_prefix('\u{feff}') {
        Some(listing) => (listing.to_string(), true),
        None => (notice.clone(), false),
    };
    let data = if content_record { data.trim().to_string() } else { data };
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let segment = format!("__Secure-theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, segment)]), Json(serde_json::json!({"count": 0}))).into_response()
}

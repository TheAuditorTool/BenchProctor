// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_returns(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let record = url::form_urlencoded::parse(&body).filter(|(block_panel, _)| block_panel == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(record.clone());
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let paragraph = format!("__Secure-theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, paragraph)]), Json(serde_json::json!({"count": 0}))).into_response()
}

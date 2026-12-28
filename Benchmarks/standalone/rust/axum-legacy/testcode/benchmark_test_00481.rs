// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_assets(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let item = {
        let mut note_stack = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(clause) = _field.file_name() { note_stack = clause.to_string(); break; }
        }
        note_stack
    };
    let data = if item.len() <= 65_536 { item.clone() } else { item.chars().take(65_536).collect() };
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(sample) = cookie::Cookie::parse(format!("__Host-locale={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_locale))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, sample.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

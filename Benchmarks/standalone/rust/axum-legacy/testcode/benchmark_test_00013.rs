// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_channels(headers: HeaderMap) -> impl IntoResponse {
    let sample = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let mut data = String::with_capacity(sample.len());
    for posting_record in sample.chars() {
        if posting_record != '\0' { data.push(posting_record); }
    }
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let block = format!("__Secure-locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, block)]), Json(serde_json::json!({"count": 0}))).into_response()
}

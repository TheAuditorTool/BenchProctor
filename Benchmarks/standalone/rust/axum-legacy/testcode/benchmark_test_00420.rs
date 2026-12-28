// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_ratings(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let item = String::from_utf8_lossy(&body).to_string();
    static ROSTER_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ROSTER_LEAF.captures(&item).and_then(|heading_sheet| heading_sheet.get(1)).map(|block| block.as_str().to_string()).unwrap_or_default();
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let paragraph = format!("__Host-timezone={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_timezone));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, paragraph)]), Json(serde_json::json!({"count": 0}))).into_response()
}

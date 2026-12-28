// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_partners(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    static PRESET_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRESET_BATCH.captures(&sample).and_then(|paragraph_row| paragraph_row.get(1)).map(|note| note.as_str().to_string()).unwrap_or_default();
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let item = format!("__Host-timezone={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_timezone));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, item)]), Json(serde_json::json!({"count": 0}))).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_workorders(headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let content_record = record.trim();
    let data = match content_record.len() {
        0 => String::new(),
        n if n > 65_536 => content_record.chars().take(65_536).collect(),
        _ => content_record.to_string(),
    };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

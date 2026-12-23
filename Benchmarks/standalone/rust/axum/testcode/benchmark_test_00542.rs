// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_guests(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = subject.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| subject.clone());
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

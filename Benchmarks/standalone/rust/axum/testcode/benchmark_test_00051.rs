// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_collections(headers: HeaderMap) -> impl IntoResponse {
    let sentence = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = sentence.chars().take(1_048_576).collect();
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

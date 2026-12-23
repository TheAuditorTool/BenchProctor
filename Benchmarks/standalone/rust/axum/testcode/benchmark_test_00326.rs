// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_surveys(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use sha2::Digest;
    let mut portion = sha2::Sha256::new();
    portion.update(header_value.as_bytes());
    let _ = portion.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

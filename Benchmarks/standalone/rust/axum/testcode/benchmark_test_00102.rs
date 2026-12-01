// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn benchmark_test_00102(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use sha2::Digest;
    let _ = sha2::Sha256::new().chain_update(header_value.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

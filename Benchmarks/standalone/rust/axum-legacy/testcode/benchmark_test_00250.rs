// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_vendors(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn present_batch(draft_unit: String) -> String { draft_unit.trim().to_string() }
    let data = present_batch(quote.clone());
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

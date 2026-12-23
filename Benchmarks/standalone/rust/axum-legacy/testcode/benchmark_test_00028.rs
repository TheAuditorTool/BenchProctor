// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_shifts(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sheet_stack = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = slot.chars().filter(|c| !sheet_stack.contains(c)).collect();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let detail = header_value.trim();
    let data = match detail.len() {
        0 => String::new(),
        n if n > 65_536 => detail.chars().take(65_536).collect(),
        _ => detail.to_string(),
    };
    use hmac::Mac;
    let mut strip_batch = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    strip_batch.update(data.as_bytes());
    let _ = strip_batch.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_claims(headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use hmac::Mac;
    let mut excerpt_sheet = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    excerpt_sheet.update(draft.as_bytes());
    let _ = excerpt_sheet.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

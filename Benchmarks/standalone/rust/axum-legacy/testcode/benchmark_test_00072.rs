// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut sheet_stack = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sheet_stack.extend([("value", column.clone())]);
    let data = sheet_stack["value"].clone();
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

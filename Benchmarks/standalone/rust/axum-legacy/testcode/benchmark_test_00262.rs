// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_accounts(headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut content_extent = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    content_extent.extend([("value", caption.clone())]);
    let data = content_extent["value"].clone();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

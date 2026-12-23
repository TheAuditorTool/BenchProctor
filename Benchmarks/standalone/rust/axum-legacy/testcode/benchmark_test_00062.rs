// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_balances(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let paragraph_card = std::collections::HashMap::from([("value", topic.clone())]);
    let data = paragraph_card.get("value").cloned().unwrap_or_default();
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

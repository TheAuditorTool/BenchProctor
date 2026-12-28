// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_invoices(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&topic).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    use hmac::Mac;
    let mut paragraph_card = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    paragraph_card.update(data.as_bytes());
    let _ = paragraph_card.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

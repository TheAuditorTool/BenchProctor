// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_channels(body: Bytes) -> impl IntoResponse {
    let draft = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|remark_record| remark_record.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&draft).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    use hmac::Mac;
    let mut column = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    column.update(data.as_bytes());
    let _ = column.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

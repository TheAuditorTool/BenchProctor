// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_carts(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    let mut data = topic.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use hmac::Mac;
    let mut subject_lot = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    subject_lot.update(data.as_bytes());
    let _ = subject_lot.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

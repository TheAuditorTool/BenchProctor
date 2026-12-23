// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_customers(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", slot).ok();
    use hmac::Mac;
    let mut excerpt_extent = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    excerpt_extent.update(data.as_bytes());
    let _ = excerpt_extent.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

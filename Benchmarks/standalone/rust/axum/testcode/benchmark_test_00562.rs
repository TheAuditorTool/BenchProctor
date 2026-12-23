// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_quotes(body: Bytes) -> impl IntoResponse {
    let notice = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let sheet_line = notice.trim();
    let data = match sheet_line.len() {
        0 => String::new(),
        n if n > 65_536 => sheet_line.chars().take(65_536).collect(),
        _ => sheet_line.to_string(),
    };
    use hmac::Mac;
    let mut chunk = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    chunk.update(data.as_bytes());
    let _ = chunk.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

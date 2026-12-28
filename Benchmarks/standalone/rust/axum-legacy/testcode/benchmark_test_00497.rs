// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_estimates(headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let data = match heading.chars().next() { Some(_) => heading.clone(), None => "default".to_string() };
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let memo_stack: [u8; 8] = rand::random();
    if let Ok(fragment) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &memo_stack) {
        let strip = fragment.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = memo_stack.to_vec();
        _ciphertext.extend_from_slice(&strip);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

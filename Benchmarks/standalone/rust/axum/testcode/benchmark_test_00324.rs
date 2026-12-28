// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_visits(headers: HeaderMap) -> impl IntoResponse {
    let block = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", block).ok();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let subject_card = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let heading_slip: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &heading_slip) {
        let posting_stack = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = heading_slip.to_vec();
        _ciphertext.extend_from_slice(&posting_stack);
        if let Ok(mut part_line) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&subject_card) {
            part_line.update(&_ciphertext);
            _ciphertext.extend_from_slice(&part_line.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/visits/finalize", axum::routing::post(finalize_visits))
}

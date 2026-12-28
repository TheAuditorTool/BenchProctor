// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_kits(body: Bytes) -> impl IntoResponse {
    let block = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let mut data = String::with_capacity(block.len());
    for slot_leaf in block.chars() {
        if slot_leaf != '\0' { data.push(slot_leaf); }
    }
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let posting = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let block_field: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &block_field) {
        let heading_column = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = block_field.to_vec();
        _ciphertext.extend_from_slice(&heading_column);
        if let Ok(mut fragment_part) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&posting) {
            fragment_part.update(&_ciphertext);
            _ciphertext.extend_from_slice(&fragment_part.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

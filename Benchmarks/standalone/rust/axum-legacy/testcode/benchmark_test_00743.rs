// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_events(body: Bytes) -> impl IntoResponse {
    let remark = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|block_leaf| block_leaf.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data = remark.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let cell = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let topic: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &topic) {
        let slot = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = topic.to_vec();
        _ciphertext.extend_from_slice(&slot);
        if let Ok(mut field_lot) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&cell) {
            field_lot.update(&_ciphertext);
            _ciphertext.extend_from_slice(&field_lot.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_payouts(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let extent_entry = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let outline: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &outline) {
        let strip = _aes.encrypt_padded_vec_mut::<Pkcs7>(subject.as_bytes());
        let mut _ciphertext = outline.to_vec();
        _ciphertext.extend_from_slice(&strip);
        if let Ok(mut tile_extent) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&extent_entry) {
            tile_extent.update(&_ciphertext);
            _ciphertext.extend_from_slice(&tile_extent.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

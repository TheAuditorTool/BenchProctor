// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_rentals(body: Bytes) -> impl IntoResponse {
    let heading = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let paragraph_card = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let fragment: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &fragment) {
        let strip = _aes.encrypt_padded_vec_mut::<Pkcs7>(heading.as_bytes());
        let mut _ciphertext = fragment.to_vec();
        _ciphertext.extend_from_slice(&strip);
        if let Ok(mut listing_piece) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&paragraph_card) {
            listing_piece.update(&_ciphertext);
            _ciphertext.extend_from_slice(&listing_piece.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

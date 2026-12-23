// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_vouchers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let quote = {
        let mut tile_column = String::new();
        while let Ok(Some(notice)) = multipart.next_field().await {
            if let Some(content) = notice.file_name() { tile_column = content.to_string(); break; }
        }
        tile_column
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", quote).ok();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let segment = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let passage_extent: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &passage_extent) {
        let clause = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = passage_extent.to_vec();
        _ciphertext.extend_from_slice(&clause);
        if let Ok(mut listing) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&segment) {
            listing.update(&_ciphertext);
            _ciphertext.extend_from_slice(&listing.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

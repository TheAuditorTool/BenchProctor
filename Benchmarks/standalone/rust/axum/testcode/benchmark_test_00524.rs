// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn batch_orders(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let listing = form.get("field").cloned().unwrap_or_default();
    let data: String = listing.chars().take(1_048_576).collect();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let quote_strip = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let content: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &content) {
        let clause = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = content.to_vec();
        _ciphertext.extend_from_slice(&clause);
        if let Ok(mut row) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&quote_strip) {
            row.update(&_ciphertext);
            _ciphertext.extend_from_slice(&row.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

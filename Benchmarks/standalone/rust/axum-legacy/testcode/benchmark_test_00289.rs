// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_expenses(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let slot = params.get("id").cloned().unwrap_or_default();
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let tile_leaf = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let paragraph: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &paragraph) {
        let remark = _aes.encrypt_padded_vec_mut::<Pkcs7>(slot.as_bytes());
        let mut _ciphertext = paragraph.to_vec();
        _ciphertext.extend_from_slice(&remark);
        if let Ok(mut tile) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&tile_leaf) {
            tile.update(&_ciphertext);
            _ciphertext.extend_from_slice(&tile.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

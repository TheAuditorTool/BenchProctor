// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_proposals(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if slot.len() <= 65_536 { slot.clone() } else { slot.chars().take(65_536).collect() };
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let excerpt_item: [u8; 8] = rand::random();
    if let Ok(paragraph) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &excerpt_item) {
        let part = paragraph.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = excerpt_item.to_vec();
        _ciphertext.extend_from_slice(&part);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

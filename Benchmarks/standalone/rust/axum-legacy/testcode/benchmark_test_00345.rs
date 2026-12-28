// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_packages(headers: HeaderMap) -> impl IntoResponse {
    let strip = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = strip.as_bytes().to_vec();
        let slot_group = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + slot_group, slot_group as u8);
        for heading in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(heading.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

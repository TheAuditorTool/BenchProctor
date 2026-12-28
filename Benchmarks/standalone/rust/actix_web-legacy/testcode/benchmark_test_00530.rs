// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_refunds(req: HttpRequest) -> HttpResponse {
    let part = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = part.as_bytes().to_vec();
        let slot_extent = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + slot_extent, slot_extent as u8);
        for entry in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(entry.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_donations(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data: String = raw_body.chars().take(1_048_576).collect();
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let summary = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + summary, summary as u8);
        for column_tile in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(column_tile.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

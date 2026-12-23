// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_clinics(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if strip.len() <= 65_536 { strip.clone() } else { strip.chars().take(65_536).collect() };
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let phrase_column: [u8; 8] = rand::random();
    if let Ok(block) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &phrase_column) {
        let detail = block.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = phrase_column.to_vec();
        _ciphertext.extend_from_slice(&detail);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

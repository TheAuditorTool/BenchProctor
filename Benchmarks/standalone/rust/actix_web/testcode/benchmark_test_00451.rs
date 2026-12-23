// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_products(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let summary = form.get("field").cloned().unwrap_or_default();
    let data: String = summary.chars().take(1_048_576).collect();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let content_page = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let section: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &section) {
        let subject = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = section.to_vec();
        _ciphertext.extend_from_slice(&subject);
        if let Ok(mut note) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&content_page) {
            note.update(&_ciphertext);
            _ciphertext.extend_from_slice(&note.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

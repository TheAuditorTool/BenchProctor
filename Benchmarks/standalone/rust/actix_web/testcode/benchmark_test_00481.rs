// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_timesheets(body: web::Bytes) -> HttpResponse {
    let item = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let mut data = String::with_capacity(item.len());
    for field_block in item.chars() {
        if field_block != '\0' { data.push(field_block); }
    }
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let portion = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let text: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &text) {
        let sentence = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = text.to_vec();
        _ciphertext.extend_from_slice(&sentence);
        if let Ok(mut snapshot_sheet) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&portion) {
            snapshot_sheet.update(&_ciphertext);
            _ciphertext.extend_from_slice(&snapshot_sheet.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

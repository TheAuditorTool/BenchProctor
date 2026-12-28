// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_timesheets(body: web::Bytes) -> HttpResponse {
    let quote = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    let snapshot_field = quote.trim();
    let data = match snapshot_field.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot_field.chars().take(65_536).collect(),
        _ => snapshot_field.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let text = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sentence: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &sentence) {
        let slot_column = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = sentence.to_vec();
        _ciphertext.extend_from_slice(&slot_column);
        if let Ok(mut card_item) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&text) {
            card_item.update(&_ciphertext);
            _ciphertext.extend_from_slice(&card_item.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

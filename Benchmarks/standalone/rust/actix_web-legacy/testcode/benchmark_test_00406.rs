// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_periods(body: web::Bytes) -> HttpResponse {
    let text = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|paragraph_sheet| paragraph_sheet.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let data = serde_json::from_str::<serde_json::Value>(&text)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let sample = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + sample, sample as u8);
        for memo in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(memo.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_drivers(req: HttpRequest) -> HttpResponse {
    let item = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let (data, subject_field) = match item.strip_prefix('\u{feff}') {
        Some(sentence) => (sentence.to_string(), true),
        None => (item.clone(), false),
    };
    let data = if subject_field { data.trim().to_string() } else { data };
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let notice = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + notice, notice as u8);
        for text in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(text.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

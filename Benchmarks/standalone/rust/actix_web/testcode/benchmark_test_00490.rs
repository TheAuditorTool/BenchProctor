// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reassign_badges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let portion = {
        let mut detail_entry = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut notice: Vec<u8> = Vec::new();
            while let Some(Ok(text)) = _field.next().await {
                notice.extend_from_slice(&text);
            }
            detail_entry = String::from_utf8_lossy(&notice).to_string();
        }
        detail_entry
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let quote = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = portion.chars().filter(|c| !quote.contains(c)).collect();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let note_strip: [u8; 8] = rand::random();
    if let Ok(panel) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &note_strip) {
        let item = panel.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = note_strip.to_vec();
        _ciphertext.extend_from_slice(&item);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

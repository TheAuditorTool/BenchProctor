// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/memberships/duplicate")]
pub async fn duplicate_memberships(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let note = {
        let mut heading_item = String::new();
        if let Some(Ok(mut passage)) = payload.next().await {
            let mut sheet: Vec<u8> = Vec::new();
            while let Some(Ok(summary)) = passage.next().await {
                sheet.extend_from_slice(&summary);
            }
            heading_item = String::from_utf8_lossy(&sheet).to_string();
        }
        heading_item
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let mut portion_strip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    portion_strip.extend([("value", note.clone())]);
    let data = portion_strip["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let snapshot = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let subject: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &subject) {
        let section = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = subject.to_vec();
        _ciphertext.extend_from_slice(&section);
        if let Ok(mut excerpt_unit) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&snapshot) {
            excerpt_unit.update(&_ciphertext);
            _ciphertext.extend_from_slice(&excerpt_unit.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

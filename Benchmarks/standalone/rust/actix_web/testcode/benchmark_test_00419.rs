// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_pledges(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let data = panel.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let paragraph_field: [u8; 8] = rand::random();
    if let Ok(sentence) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &paragraph_field) {
        let quote = sentence.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = paragraph_field.to_vec();
        _ciphertext.extend_from_slice(&quote);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

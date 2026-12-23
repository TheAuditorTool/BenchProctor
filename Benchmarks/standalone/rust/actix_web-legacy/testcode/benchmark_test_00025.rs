// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_coupons(body: web::Bytes) -> HttpResponse {
    let sample = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|element_slip| element_slip.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let data = format!("{:.65535}", sample);
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let detail: [u8; 8] = rand::random();
    if let Ok(block) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &detail) {
        let text = block.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = detail.to_vec();
        _ciphertext.extend_from_slice(&text);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

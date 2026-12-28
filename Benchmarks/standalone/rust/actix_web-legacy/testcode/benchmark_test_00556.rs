// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/facilities/hold")]
pub async fn hold_facilities(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let entry = {
        let mut outline_field = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut section: Vec<u8> = Vec::new();
            while let Some(Ok(part)) = _field.next().await {
                section.extend_from_slice(&part);
            }
            outline_field = String::from_utf8_lossy(&section).to_string();
        }
        outline_field
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let record = entry.trim();
    let data = match record.len() {
        0 => String::new(),
        n if n > 65_536 => record.chars().take(65_536).collect(),
        _ => record.to_string(),
    };
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let piece_row: [u8; 8] = rand::random();
    if let Ok(remark) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &piece_row) {
        let listing = remark.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = piece_row.to_vec();
        _ciphertext.extend_from_slice(&listing);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

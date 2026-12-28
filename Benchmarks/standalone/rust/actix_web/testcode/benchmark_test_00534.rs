// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn confirm_reviews(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sentence = {
        let mut page_leaf = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut item: Vec<u8> = Vec::new();
            while let Some(Ok(quote)) = _field.next().await {
                item.extend_from_slice(&quote);
            }
            page_leaf = String::from_utf8_lossy(&item).to_string();
        }
        page_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let portion = sentence.trim();
    let data = match portion.len() {
        0 => String::new(),
        n if n > 65_536 => portion.chars().take(65_536).collect(),
        _ => portion.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let chunk_stack: [u8; 8] = rand::random();
    let _ciphertext = cbc::Encryptor::<des::TdesEde3>::new_from_slices(&data_key, &chunk_stack).map(|c| c.encrypt_padded_vec::<Pkcs7>(data.as_bytes())).unwrap_or_default();
    tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

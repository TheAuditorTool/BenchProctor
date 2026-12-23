// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn finalize_donations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let strip = {
        let mut field_batch = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut block: Vec<u8> = Vec::new();
            while let Some(Ok(text)) = _field.next().await {
                block.extend_from_slice(&text);
            }
            field_batch = String::from_utf8_lossy(&block).to_string();
        }
        field_batch
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let data: String = strip.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| strip.clone());
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (fragment, sealed_body) = sealed.split_at(12);
        let fragment: [u8; 12] = fragment.try_into().unwrap_or_default();
        if let Ok(outline_sheet) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = outline_sheet.decrypt(aes_gcm::Nonce::from_slice(&fragment), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

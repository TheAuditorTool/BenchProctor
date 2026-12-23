// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn extend_events(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let fragment = {
        let mut phrase_stack = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut text: Vec<u8> = Vec::new();
            while let Some(Ok(memo)) = _field.next().await {
                text.extend_from_slice(&memo);
            }
            phrase_stack = String::from_utf8_lossy(&text).to_string();
        }
        phrase_stack
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data: String = fragment.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| fragment.clone());
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (detail, sealed_body) = sealed.split_at(8);
        if let Ok(topic_extent) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, detail) {
            let plain = topic_extent.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

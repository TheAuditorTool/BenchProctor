// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn unlock_fulfillments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let listing = {
        let mut block_tile = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(paragraph) = _field.content_disposition().and_then(|record| record.get_filename()) { block_tile = paragraph.to_string(); break; }
        }
        block_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", listing).ok();
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (slot_strip, sealed_body) = sealed.split_at(12);
        let slot_strip: [u8; 12] = slot_strip.try_into().unwrap_or_default();
        if let Ok(note_unit) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = note_unit.decrypt(aes_gcm::Nonce::from_slice(&slot_strip), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/fulfillments/unlock", actix_web::web::post().to(unlock_fulfillments));
}

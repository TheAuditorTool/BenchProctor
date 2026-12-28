// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn lock_clinics(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let remark = {
        let mut chunk_extent = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(listing) = _field.content_disposition().and_then(|part| part.get_filename()) { chunk_extent = listing.to_string(); break; }
        }
        chunk_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", remark).ok();
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (paragraph, sealed_body) = sealed.split_at(8);
        if let Ok(snapshot_panel) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, paragraph) {
            let plain = snapshot_panel.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

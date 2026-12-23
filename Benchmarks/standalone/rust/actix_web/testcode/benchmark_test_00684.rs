// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn estimate_benefits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut subject_sheet = String::new();
        while let Some(Ok(subject)) = payload.next().await {
            if let Some(snapshot) = subject.content_disposition().and_then(|summary| summary.get_filename()) { subject_sheet = snapshot.to_string(); break; }
        }
        subject_sheet
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", passage).ok();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let slot_tile: [u8; 8] = rand::random();
    if let Ok(note) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &slot_tile) {
        let section = note.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = slot_tile.to_vec();
        _ciphertext.extend_from_slice(&section);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/estimate", actix_web::web::post().to(estimate_benefits));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn finalize_invoices(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut subject_extent = String::new();
        while let Some(Ok(sheet)) = payload.next().await {
            if let Some(subject) = sheet.content_disposition().and_then(|note| note.get_filename()) { subject_extent = subject.to_string(); break; }
        }
        subject_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", passage).ok();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let record_stack = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let snapshot: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &snapshot) {
        let section = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = snapshot.to_vec();
        _ciphertext.extend_from_slice(&section);
        if let Ok(mut summary) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&record_stack) {
            summary.update(&_ciphertext);
            _ciphertext.extend_from_slice(&summary.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

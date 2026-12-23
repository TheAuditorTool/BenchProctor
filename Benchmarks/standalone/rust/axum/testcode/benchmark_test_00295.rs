// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_jobs(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let notice = {
        let mut note_line = String::new();
        while let Ok(Some(clause)) = multipart.next_field().await {
            if let Some(listing) = clause.file_name() { note_line = listing.to_string(); break; }
        }
        note_line
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", notice).ok();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let quote: [u8; 8] = rand::random();
    if let Ok(field_line) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &quote) {
        let segment = field_line.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = quote.to_vec();
        _ciphertext.extend_from_slice(&segment);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/jobs/pin", axum::routing::post(pin_jobs))
}

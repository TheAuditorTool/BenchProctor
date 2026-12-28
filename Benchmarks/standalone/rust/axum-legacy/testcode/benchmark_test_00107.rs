// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_addresses(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let heading = {
        let mut detail_page = String::new();
        if let Ok(Some(fragment)) = multipart.next_field().await {
            detail_page = fragment.text().await.unwrap_or_default();
        }
        detail_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let strip = heading.trim();
    let data = match strip.len() {
        0 => String::new(),
        n if n > 65_536 => strip.chars().take(65_536).collect(),
        _ => strip.to_string(),
    };
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let outline: [u8; 8] = rand::random();
    if let Ok(sample_group) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &outline) {
        let clause = sample_group.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = outline.to_vec();
        _ciphertext.extend_from_slice(&clause);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

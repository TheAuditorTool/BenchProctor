// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_transfers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let row = {
        let mut sample_page = String::new();
        if let Ok(Some(listing)) = multipart.next_field().await {
            sample_page = listing.text().await.unwrap_or_default();
        }
        sample_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let mut segment = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    segment.extend([("value", row.clone())]);
    let data = segment["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let quote: [u8; 8] = rand::random();
    if let Ok(topic_panel) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &quote) {
        let content = topic_panel.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = quote.to_vec();
        _ciphertext.extend_from_slice(&content);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

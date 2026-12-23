// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_memberships(body: Bytes) -> impl IntoResponse {
    let row = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|memo_row| memo_row.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let quote = row.trim();
    let data = match quote.len() {
        0 => String::new(),
        n if n > 65_536 => quote.chars().take(65_536).collect(),
        _ => quote.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let content: [u8; 8] = rand::random();
    if let Ok(listing) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &content) {
        let slot_panel = listing.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = content.to_vec();
        _ciphertext.extend_from_slice(&slot_panel);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

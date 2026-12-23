// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_agreements(headers: HeaderMap) -> impl IntoResponse {
    let listing = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    let card_row = listing.trim();
    let data = match card_row.len() {
        0 => String::new(),
        n if n > 65_536 => card_row.chars().take(65_536).collect(),
        _ => card_row.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let clause: [u8; 8] = rand::random();
    if let Ok(content) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &clause) {
        let notice = content.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = clause.to_vec();
        _ciphertext.extend_from_slice(&notice);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

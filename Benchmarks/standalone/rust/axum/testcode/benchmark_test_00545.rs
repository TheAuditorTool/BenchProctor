// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_payments(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let data = posting.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let heading_piece: [u8; 8] = rand::random();
    if let Ok(row) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &heading_piece) {
        let block = row.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = heading_piece.to_vec();
        _ciphertext.extend_from_slice(&block);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

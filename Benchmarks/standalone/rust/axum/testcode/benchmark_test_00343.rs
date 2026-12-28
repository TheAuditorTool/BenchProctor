// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_receipts(body: Bytes) -> impl IntoResponse {
    let card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let snapshot_group = card.trim();
    let data = match snapshot_group.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot_group.chars().take(65_536).collect(),
        _ => snapshot_group.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let title: [u8; 8] = rand::random();
    if let Ok(snapshot) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &title) {
        let block = snapshot.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = title.to_vec();
        _ciphertext.extend_from_slice(&block);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

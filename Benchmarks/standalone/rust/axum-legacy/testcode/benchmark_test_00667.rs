// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_drivers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let clause = {
        let mut sentence_strip = String::new();
        while let Ok(Some(subject)) = multipart.next_field().await {
            if let Some(fragment) = subject.file_name() { sentence_strip = fragment.to_string(); break; }
        }
        sentence_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    tokio::task_local! { static ALMANAC_ITEM: String; }
    let data = ALMANAC_ITEM.scope(clause.clone(), async { ALMANAC_ITEM.with(|value| value.clone()) }).await;
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let chunk_entry = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let extent_card: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &extent_card) {
        let entry_tile = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = extent_card.to_vec();
        _ciphertext.extend_from_slice(&entry_tile);
        if let Ok(mut extent_row) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&chunk_entry) {
            extent_row.update(&_ciphertext);
            _ciphertext.extend_from_slice(&extent_row.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

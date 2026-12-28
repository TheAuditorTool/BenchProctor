// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_programs(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let posting = {
        let mut slot_unit = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            slot_unit = _field.text().await.unwrap_or_default();
        }
        slot_unit
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let snapshot = posting.trim();
    let data = match snapshot.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot.chars().take(65_536).collect(),
        _ => snapshot.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let row: [u8; 8] = rand::random();
    let _ciphertext = cbc::Encryptor::<des::TdesEde3>::new_from_slices(&data_key, &row).map(|c| c.encrypt_padded_vec::<Pkcs7>(data.as_bytes())).unwrap_or_default();
    tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

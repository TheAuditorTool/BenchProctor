// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_enrollments(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let snapshot = {
        let mut piece_column = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(title) = _field.file_name() { piece_column = title.to_string(); break; }
        }
        piece_column
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", snapshot.clone())]);
    let data = options["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let block: [u8; 8] = rand::random();
    if let Ok(card) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &block) {
        let posting_row = card.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = block.to_vec();
        _ciphertext.extend_from_slice(&posting_row);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

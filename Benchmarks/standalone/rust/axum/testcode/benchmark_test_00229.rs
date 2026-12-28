// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_transfers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let quote_block = {
        let mut detail_sheet = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(draft_item) = _field.file_name() { detail_sheet = draft_item.to_string(); break; }
        }
        detail_sheet
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote_block });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", quote_block.clone())]);
    let data = options["value"].clone();
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(draft_strip) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let record_page: [u8; 12] = rand::random();
        let mut _ciphertext = record_page.to_vec();
        _ciphertext.extend(draft_strip.encrypt(&record_page.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

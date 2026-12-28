// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_invoices(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let fragment = {
        let mut field_stack = String::new();
        if let Ok(Some(column)) = multipart.next_field().await {
            field_stack = column.text().await.unwrap_or_default();
        }
        field_stack
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let chunk_card = fragment.trim();
    let data = match chunk_card.len() {
        0 => String::new(),
        n if n > 65_536 => chunk_card.chars().take(65_536).collect(),
        _ => chunk_card.to_string(),
    };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(text_item) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let caption_page: [u8; 12] = rand::random();
        let mut _ciphertext = caption_page.to_vec();
        _ciphertext.extend(text_item.encrypt(aes_gcm::Nonce::from_slice(&caption_page), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

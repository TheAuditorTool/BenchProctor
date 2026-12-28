// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_tickets(headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let (data, card_piece) = match row.strip_prefix('\u{feff}') {
        Some(block) => (block.to_string(), true),
        None => (row.clone(), false),
    };
    let data = if card_piece { data.trim().to_string() } else { data };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(card) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let sample_batch: [u8; 12] = rand::random();
        let mut _ciphertext = sample_batch.to_vec();
        _ciphertext.extend(card.encrypt(&sample_batch.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

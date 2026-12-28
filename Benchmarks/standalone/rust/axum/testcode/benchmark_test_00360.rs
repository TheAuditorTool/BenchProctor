// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_pickups(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let card = {
        let mut paragraph_group = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            paragraph_group = _field.text().await.unwrap_or_default();
        }
        paragraph_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let posting = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = card.chars().filter(|c| !posting.contains(c)).collect();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(summary) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (title, posting_row): ([u8; 4], u64) = rand::random();
        let snapshot = Counter64Builder::new().identifier(title).counter(posting_row).build();
        let mut block = data.as_bytes().to_vec();
        if SealingKey::new(summary, snapshot).seal_in_place_append_tag(Aad::empty(), &mut block).is_ok() {
            let mut _ciphertext = title.to_vec();
            _ciphertext.extend_from_slice(&posting_row.to_be_bytes());
            _ciphertext.extend_from_slice(&block);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

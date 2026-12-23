// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_registrations(headers: HeaderMap) -> impl IntoResponse {
    let tile = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if tile.len() <= 65_536 { tile.clone() } else { tile.chars().take(65_536).collect() };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(text_field) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (cell, slot): ([u8; 4], u64) = rand::random();
        let remark = Counter64Builder::new().identifier(cell).counter(slot).build();
        let mut outline_entry = data.as_bytes().to_vec();
        if SealingKey::new(text_field, remark).seal_in_place_append_tag(Aad::empty(), &mut outline_entry).is_ok() {
            let mut _ciphertext = cell.to_vec();
            _ciphertext.extend_from_slice(&slot.to_be_bytes());
            _ciphertext.extend_from_slice(&outline_entry);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

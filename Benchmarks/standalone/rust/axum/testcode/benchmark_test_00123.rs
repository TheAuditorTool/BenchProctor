// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_drivers(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data: String = raw_body.chars().take(1_048_576).collect();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(quote) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (cell_entry, notice): ([u8; 4], u64) = rand::random();
        let clause = Counter64Builder::new().identifier(cell_entry).counter(notice).build();
        let mut listing = data.as_bytes().to_vec();
        if SealingKey::new(quote, clause).seal_in_place_append_tag(Aad::empty(), &mut listing).is_ok() {
            let mut _ciphertext = cell_entry.to_vec();
            _ciphertext.extend_from_slice(&notice.to_be_bytes());
            _ciphertext.extend_from_slice(&listing);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

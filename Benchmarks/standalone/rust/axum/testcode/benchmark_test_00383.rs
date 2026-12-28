// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_leases(headers: HeaderMap) -> impl IntoResponse {
    let block = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct PamphletPage { value: String }
    let PamphletPage { value: data } = PamphletPage { value: block.clone() };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(element_record) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (row, posting): ([u8; 4], u64) = rand::random();
        let extent_block = Counter64Builder::new().identifier(row).counter(posting).build();
        let mut portion_piece = data.as_bytes().to_vec();
        if SealingKey::new(element_record, extent_block).seal_in_place_append_tag(Aad::empty(), &mut portion_piece).is_ok() {
            let mut _ciphertext = row.to_vec();
            _ciphertext.extend_from_slice(&posting.to_be_bytes());
            _ciphertext.extend_from_slice(&portion_piece);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

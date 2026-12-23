// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_plans(headers: HeaderMap) -> impl IntoResponse {
    let cell = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let note_column = cell.trim();
    let data = match note_column.len() {
        0 => String::new(),
        n if n > 65_536 => note_column.chars().take(65_536).collect(),
        _ => note_column.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(tile) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (slot, part): ([u8; 4], u64) = rand::random();
        let panel_leaf = Counter64Builder::new().identifier(slot).counter(part).build();
        let mut topic = data.as_bytes().to_vec();
        if SealingKey::new(tile, panel_leaf).seal_in_place_append_tag(Aad::empty(), &mut topic).is_ok() {
            let mut _ciphertext = slot.to_vec();
            _ciphertext.extend_from_slice(&part.to_be_bytes());
            _ciphertext.extend_from_slice(&topic);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

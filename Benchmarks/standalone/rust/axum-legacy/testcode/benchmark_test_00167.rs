// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_inspections(body: Bytes) -> impl IntoResponse {
    let cell = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    let memo_column = std::collections::HashMap::from([("value", cell.clone())]);
    let data = memo_column.get("value").cloned().unwrap_or_default();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(topic) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (tile, part): ([u8; 4], u64) = rand::random();
        let element_leaf = Counter64Builder::new().identifier(tile).counter(part).build();
        let mut paragraph = data.as_bytes().to_vec();
        if SealingKey::new(topic, element_leaf).seal_in_place_append_tag(Aad::empty(), &mut paragraph).is_ok() {
            let mut _ciphertext = tile.to_vec();
            _ciphertext.extend_from_slice(&part.to_be_bytes());
            _ciphertext.extend_from_slice(&paragraph);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

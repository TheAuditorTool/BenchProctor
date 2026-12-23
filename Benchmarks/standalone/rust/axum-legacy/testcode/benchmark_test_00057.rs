// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_milestones(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let data = slot.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(text_record) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (topic, cell): ([u8; 4], u64) = rand::random();
        let paragraph = Counter64Builder::new().identifier(topic).counter(cell).build();
        let mut snapshot_slip = data.as_bytes().to_vec();
        if SealingKey::new(text_record, paragraph).seal_in_place_append_tag(Aad::empty(), &mut snapshot_slip).is_ok() {
            let mut _ciphertext = topic.to_vec();
            _ciphertext.extend_from_slice(&cell.to_be_bytes());
            _ciphertext.extend_from_slice(&snapshot_slip);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

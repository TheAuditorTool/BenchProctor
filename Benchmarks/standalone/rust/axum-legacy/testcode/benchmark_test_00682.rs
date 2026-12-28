// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_discounts(headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let mut posting_field = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    posting_field.extend([("value", subject.clone())]);
    let data = posting_field["value"].clone();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(strip) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (column, clause): ([u8; 4], u64) = rand::random();
        let remark_strip = Counter64Builder::new().identifier(column).counter(clause).build();
        let mut fragment = data.as_bytes().to_vec();
        if SealingKey::new(strip, remark_strip).seal_in_place_append_tag(Aad::empty(), &mut fragment).is_ok() {
            let mut _ciphertext = column.to_vec();
            _ciphertext.extend_from_slice(&clause.to_be_bytes());
            _ciphertext.extend_from_slice(&fragment);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

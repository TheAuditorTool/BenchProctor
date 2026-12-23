// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_venues(body: web::Bytes) -> HttpResponse {
    let block = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|phrase_stack| phrase_stack.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let data = serde_json::from_str::<serde_json::Value>(&block)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(text) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (detail, fragment): ([u8; 4], u64) = rand::random();
        let draft_slip = Counter64Builder::new().identifier(detail).counter(fragment).build();
        let mut memo = data.as_bytes().to_vec();
        if SealingKey::new(text, draft_slip).seal_in_place_append_tag(Aad::empty(), &mut memo).is_ok() {
            let mut _ciphertext = detail.to_vec();
            _ciphertext.extend_from_slice(&fragment.to_be_bytes());
            _ciphertext.extend_from_slice(&memo);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_dispatches(body: web::Bytes) -> HttpResponse {
    let strip = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let row_unit = std::collections::HashMap::from([("value", strip.clone())]);
    let data = row_unit.get("value").cloned().unwrap_or_default();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(text) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (block, memo): ([u8; 4], u64) = rand::random();
        let outline_part = Counter64Builder::new().identifier(block).counter(memo).build();
        let mut sample = data.as_bytes().to_vec();
        if SealingKey::new(text, outline_part).seal_in_place_append_tag(Aad::empty(), &mut sample).is_ok() {
            let mut _ciphertext = block.to_vec();
            _ciphertext.extend_from_slice(&memo.to_be_bytes());
            _ciphertext.extend_from_slice(&sample);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_locations(req: HttpRequest) -> HttpResponse {
    let paragraph = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(strip_record) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (entry, section): ([u8; 4], u64) = rand::random();
        let memo_leaf = Counter64Builder::new().identifier(entry).counter(section).build();
        let mut portion_unit = paragraph.as_bytes().to_vec();
        if SealingKey::new(strip_record, memo_leaf).seal_in_place_append_tag(Aad::empty(), &mut portion_unit).is_ok() {
            let mut _ciphertext = entry.to_vec();
            _ciphertext.extend_from_slice(&section.to_be_bytes());
            _ciphertext.extend_from_slice(&portion_unit);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

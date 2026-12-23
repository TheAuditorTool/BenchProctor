// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_transfers(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if fragment.len() <= 65_536 { fragment.clone() } else { fragment.chars().take(65_536).collect() };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(slot_strip) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (text, memo): ([u8; 4], u64) = rand::random();
        let detail = Counter64Builder::new().identifier(text).counter(memo).build();
        let mut outline_field = data.as_bytes().to_vec();
        if SealingKey::new(slot_strip, detail).seal_in_place_append_tag(Aad::empty(), &mut outline_field).is_ok() {
            let mut _ciphertext = text.to_vec();
            _ciphertext.extend_from_slice(&memo.to_be_bytes());
            _ciphertext.extend_from_slice(&outline_field);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

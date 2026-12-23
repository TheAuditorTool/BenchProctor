// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_deliveries(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data: String = raw_body.chars().take(1_048_576).collect();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(sheet) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (outline_column, section): ([u8; 4], u64) = rand::random();
        let passage = Counter64Builder::new().identifier(outline_column).counter(section).build();
        let mut note = data.as_bytes().to_vec();
        if SealingKey::new(sheet, passage).seal_in_place_append_tag(Aad::empty(), &mut note).is_ok() {
            let mut _ciphertext = outline_column.to_vec();
            _ciphertext.extend_from_slice(&section.to_be_bytes());
            _ciphertext.extend_from_slice(&note);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

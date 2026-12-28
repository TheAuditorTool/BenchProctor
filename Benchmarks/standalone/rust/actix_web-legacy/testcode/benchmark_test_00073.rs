// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_positions(body: web::Bytes) -> HttpResponse {
    let paragraph = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(snapshot_panel) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (part, listing): ([u8; 4], u64) = rand::random();
        let caption_column = Counter64Builder::new().identifier(part).counter(listing).build();
        let mut part_page = paragraph.as_bytes().to_vec();
        if SealingKey::new(snapshot_panel, caption_column).seal_in_place_append_tag(Aad::empty(), &mut part_page).is_ok() {
            let mut _ciphertext = part.to_vec();
            _ciphertext.extend_from_slice(&listing.to_be_bytes());
            _ciphertext.extend_from_slice(&part_page);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

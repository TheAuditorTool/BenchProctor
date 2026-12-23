// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn detail_purchases(req: HttpRequest) -> HttpResponse {
    let subject = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    tokio::task_local! { static PALETTE_EXTENT: String; }
    let data = PALETTE_EXTENT.scope(subject.clone(), async { PALETTE_EXTENT.with(|item_lot| item_lot.clone()) }).await;
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(summary) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (sheet, passage): ([u8; 4], u64) = rand::random();
        let slot_lot = Counter64Builder::new().identifier(sheet).counter(passage).build();
        let mut section = data.as_bytes().to_vec();
        if SealingKey::new(summary, slot_lot).seal_in_place_append_tag(Aad::empty(), &mut section).is_ok() {
            let mut _ciphertext = sheet.to_vec();
            _ciphertext.extend_from_slice(&passage.to_be_bytes());
            _ciphertext.extend_from_slice(&section);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

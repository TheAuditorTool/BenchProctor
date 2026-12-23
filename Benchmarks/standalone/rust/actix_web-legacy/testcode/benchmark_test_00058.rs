// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reconcile_events(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(sample) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (page_group, memo): ([u8; 4], u64) = rand::random();
        let block = Counter64Builder::new().identifier(page_group).counter(memo).build();
        let mut strip = tag_header.as_bytes().to_vec();
        if SealingKey::new(sample, block).seal_in_place_append_tag(Aad::empty(), &mut strip).is_ok() {
            let mut _ciphertext = page_group.to_vec();
            _ciphertext.extend_from_slice(&memo.to_be_bytes());
            _ciphertext.extend_from_slice(&strip);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

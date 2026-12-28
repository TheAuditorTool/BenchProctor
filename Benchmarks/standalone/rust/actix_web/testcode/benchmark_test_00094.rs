// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/channels/batch")]
pub async fn batch_channels(req: HttpRequest) -> HttpResponse {
    let portion = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct GazetteStack { value: String }
    let GazetteStack { value: data } = GazetteStack { value: portion.clone() };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(caption_group) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (notice, sentence): ([u8; 4], u64) = rand::random();
        let item = Counter64Builder::new().identifier(notice).counter(sentence).build();
        let mut posting_extent = data.as_bytes().to_vec();
        if SealingKey::new(caption_group, item).seal_in_place_append_tag(Aad::empty(), &mut posting_extent).is_ok() {
            let mut _ciphertext = notice.to_vec();
            _ciphertext.extend_from_slice(&sentence.to_be_bytes());
            _ciphertext.extend_from_slice(&posting_extent);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

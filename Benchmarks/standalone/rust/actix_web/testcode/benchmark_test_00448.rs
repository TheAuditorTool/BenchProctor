// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reschedule_departments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let notice = {
        let mut topic_tile = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut quote: Vec<u8> = Vec::new();
            while let Some(Ok(text)) = _field.next().await {
                quote.extend_from_slice(&text);
            }
            topic_tile = String::from_utf8_lossy(&quote).to_string();
        }
        topic_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let item = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = notice.chars().filter(|c| !item.contains(c)).collect();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(note_item) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (column_lot, column_slip): ([u8; 4], u64) = rand::random();
        let element_group = Counter64Builder::new().identifier(column_lot).counter(column_slip).build();
        let mut remark_block = data.as_bytes().to_vec();
        if SealingKey::new(note_item, element_group).seal_in_place_append_tag(Aad::empty(), &mut remark_block).is_ok() {
            let mut _ciphertext = column_lot.to_vec();
            _ciphertext.extend_from_slice(&column_slip.to_be_bytes());
            _ciphertext.extend_from_slice(&remark_block);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/departments/reschedule", actix_web::web::post().to(reschedule_departments));
}

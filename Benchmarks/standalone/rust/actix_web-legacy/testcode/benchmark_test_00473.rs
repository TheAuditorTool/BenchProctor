// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_milestones(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(remark.len());
    for element_piece in remark.chars() {
        if element_piece != '\0' { data.push(element_piece); }
    }
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(entry) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (part, paragraph): ([u8; 4], u64) = rand::random();
        let title_stack = Counter64Builder::new().identifier(part).counter(paragraph).build();
        let mut record = data.as_bytes().to_vec();
        if SealingKey::new(entry, title_stack).seal_in_place_append_tag(Aad::empty(), &mut record).is_ok() {
            let mut _ciphertext = part.to_vec();
            _ciphertext.extend_from_slice(&paragraph.to_be_bytes());
            _ciphertext.extend_from_slice(&record);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

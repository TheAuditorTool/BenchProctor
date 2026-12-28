// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_shipments(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let element_piece = record.trim();
    let data = match element_piece.len() {
        0 => String::new(),
        n if n > 65_536 => element_piece.chars().take(65_536).collect(),
        _ => element_piece.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (paragraph, sealed_body) = sealed.split_at(12);
        let (remark, field_batch) = paragraph.split_at(4);
        let segment_stack = Counter64Builder::new().identifier(<[u8; 4]>::try_from(remark).unwrap_or_default()).counter(u64::from_be_bytes(field_batch.try_into().unwrap_or_default())).build();
        if let Ok(sample_item) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut part_item = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(sample_item, segment_stack).open_in_place(Aad::empty(), &mut part_item) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

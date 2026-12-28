// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_tours(req: HttpRequest) -> HttpResponse {
    let quote = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = quote.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (field_extent, sealed_body) = sealed.split_at(12);
        let (sentence, title_piece) = field_extent.split_at(4);
        let paragraph_part = Counter64Builder::new().identifier(<[u8; 4]>::try_from(sentence).unwrap_or_default()).counter(u64::from_be_bytes(title_piece.try_into().unwrap_or_default())).build();
        if let Ok(piece_item) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut record_tile = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(piece_item, paragraph_part).open_in_place(Aad::empty(), &mut record_tile) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

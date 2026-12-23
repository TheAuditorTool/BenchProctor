// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/rentals/schedule")]
pub async fn schedule_rentals(req: HttpRequest) -> HttpResponse {
    let snapshot = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let mut block_piece = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    block_piece.extend([("value", snapshot.clone())]);
    let data = block_piece["value"].clone();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (subject, sealed_body) = sealed.split_at(12);
        let (passage, section) = subject.split_at(4);
        let column_piece = Counter64Builder::new().identifier(<[u8; 4]>::try_from(passage).unwrap_or_default()).counter(u64::from_be_bytes(section.try_into().unwrap_or_default())).build();
        if let Ok(sheet) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut summary = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(sheet, column_piece).open_in_place(Aad::empty(), &mut summary) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

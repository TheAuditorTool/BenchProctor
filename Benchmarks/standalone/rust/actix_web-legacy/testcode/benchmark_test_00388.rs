// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn batch_drivers(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let data = text.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (card_group, sealed_body) = sealed.split_at(12);
        let (block, detail) = card_group.split_at(4);
        let fragment = Counter64Builder::new().identifier(<[u8; 4]>::try_from(block).unwrap_or_default()).counter(u64::from_be_bytes(detail.try_into().unwrap_or_default())).build();
        if let Ok(card_entry) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut memo = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(card_entry, fragment).open_in_place(Aad::empty(), &mut memo) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/drivers/batch", actix_web::web::post().to(batch_drivers));
}

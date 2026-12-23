// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn show_leads(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    let strip = std::collections::HashMap::from([("value", tag_header.clone())]);
    let data = strip.get("value").cloned().unwrap_or_default();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (snapshot_unit, sealed_body) = sealed.split_at(12);
        let (sample, block) = snapshot_unit.split_at(4);
        let detail = Counter64Builder::new().identifier(<[u8; 4]>::try_from(sample).unwrap_or_default()).counter(u64::from_be_bytes(block.try_into().unwrap_or_default())).build();
        if let Ok(draft_part) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut fragment = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(draft_part, detail).open_in_place(Aad::empty(), &mut fragment) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

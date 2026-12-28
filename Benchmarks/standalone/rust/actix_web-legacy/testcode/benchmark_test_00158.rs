// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rank_tenants(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let extent_part = record.trim();
    let data = match extent_part.len() {
        0 => String::new(),
        n if n > 65_536 => extent_part.chars().take(65_536).collect(),
        _ => extent_part.to_string(),
    };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (section, sealed_body) = sealed.split_at(8);
        if let Ok(paragraph) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, section) {
            let plain = paragraph.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

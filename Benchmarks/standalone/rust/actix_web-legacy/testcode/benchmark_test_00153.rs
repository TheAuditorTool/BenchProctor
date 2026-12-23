// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_prescriptions(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    let memo = std::collections::HashMap::from([("value", tag_header.clone())]);
    let data = memo.get("value").cloned().unwrap_or_default();
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (fragment_card, sealed_body) = sealed.split_at(8);
        if let Ok(strip) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, fragment_card) {
            let plain = strip.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_enrollments(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", sentence.clone())]);
    let data = options["value"].clone();
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (card_leaf, sealed_body) = sealed.split_at(8);
        if let Ok(portion) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, card_leaf) {
            let plain = portion.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

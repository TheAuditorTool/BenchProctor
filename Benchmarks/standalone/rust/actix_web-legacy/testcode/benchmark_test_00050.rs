// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_categories(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let mut item_field = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    item_field.extend([("value", record.clone())]);
    let data = item_field["value"].clone();
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let remark: [u8; 8] = rand::random();
    if let Ok(paragraph) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &remark) {
        let part = paragraph.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = remark.to_vec();
        _ciphertext.extend_from_slice(&part);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/categories/confirm", actix_web::web::post().to(confirm_categories));
}

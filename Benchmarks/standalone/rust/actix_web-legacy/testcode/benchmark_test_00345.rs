// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/shipments/pin")]
pub async fn pin_shipments(req: HttpRequest) -> HttpResponse {
    let entry = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let data = entry.replace("\t", " ");
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let block_column: [u8; 8] = rand::random();
    if let Ok(paragraph) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &block_column) {
        let section = paragraph.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = block_column.to_vec();
        _ciphertext.extend_from_slice(&section);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

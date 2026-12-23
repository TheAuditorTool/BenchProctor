// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_returns(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    let data = tag_header.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let block: [u8; 8] = rand::random();
    if let Ok(phrase_column) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &block) {
        let detail = phrase_column.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = block.to_vec();
        _ciphertext.extend_from_slice(&detail);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_purchases(body: web::Bytes) -> HttpResponse {
    let paragraph = url::form_urlencoded::parse(&body).filter(|(block_slip, _)| block_slip == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    let mut data = paragraph.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let record = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let section: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &section) {
        let row_block = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = section.to_vec();
        _ciphertext.extend_from_slice(&row_block);
        if let Ok(mut portion_page) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&record) {
            portion_page.update(&_ciphertext);
            _ciphertext.extend_from_slice(&portion_page.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

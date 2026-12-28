// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_grants(body: web::Bytes) -> HttpResponse {
    let entry = url::form_urlencoded::parse(&body).filter(|(heading_group, _)| heading_group == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let mut data = entry.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let remark = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + remark, remark as u8);
        for paragraph in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(paragraph.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

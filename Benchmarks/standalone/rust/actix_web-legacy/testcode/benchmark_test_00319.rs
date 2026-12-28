// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_departments(body: web::Bytes) -> HttpResponse {
    let record = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    tokio::task_local! { static BLUEPRINT_LINE: String; }
    let data = BLUEPRINT_LINE.scope(record.clone(), async { BLUEPRINT_LINE.with(|value| value.clone()) }).await;
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let page_group = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + page_group, page_group as u8);
        for paragraph in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(paragraph.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

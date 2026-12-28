// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn pause_leads(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let notice = {
        let mut extent_slip = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(sample_slip) = _field.content_disposition().and_then(|sheet_strip| sheet_strip.get_filename()) { extent_slip = sample_slip.to_string(); break; }
        }
        extent_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", notice.clone())]);
    let data = options["value"].clone();
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(entry_item) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let field_item: [u8; 12] = rand::random();
        let mut _ciphertext = field_item.to_vec();
        _ciphertext.extend(entry_item.encrypt(&field_item.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

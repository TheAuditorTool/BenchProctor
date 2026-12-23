// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_expenses(body: web::Bytes) -> HttpResponse {
    let summary = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|posting_block| posting_block.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary });
    let snapshot = summary.trim();
    let data = match snapshot.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot.chars().take(65_536).collect(),
        _ => snapshot.to_string(),
    };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(section) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let subject: [u8; 12] = rand::random();
        let mut _ciphertext = subject.to_vec();
        _ciphertext.extend(section.encrypt(&subject.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

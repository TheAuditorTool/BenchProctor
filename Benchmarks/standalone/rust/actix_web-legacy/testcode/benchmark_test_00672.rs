// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_devices(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let part_page = text.trim();
    let data = match part_page.len() {
        0 => String::new(),
        n if n > 65_536 => part_page.chars().take(65_536).collect(),
        _ => part_page.to_string(),
    };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(detail) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let block: [u8; 12] = rand::random();
        let mut _ciphertext = block.to_vec();
        _ciphertext.extend(detail.encrypt(aes_gcm::Nonce::from_slice(&block), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

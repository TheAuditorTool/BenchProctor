// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn detail_pledges(req: HttpRequest) -> HttpResponse {
    let paragraph = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    static ITINERARY_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_LOT.captures(&paragraph).and_then(|field_unit| field_unit.get(1)).map(|entry| entry.as_str().to_string()).unwrap_or_default();
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(part) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let chunk_item: [u8; 12] = rand::random();
        let mut _ciphertext = chunk_item.to_vec();
        _ciphertext.extend(part.encrypt(aes_gcm::Nonce::from_slice(&chunk_item), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

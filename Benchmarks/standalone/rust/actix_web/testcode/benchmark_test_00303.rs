// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_devices(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let (data, snapshot_sheet) = match panel.strip_prefix('\u{feff}') {
        Some(text) => (text.to_string(), true),
        None => (panel.clone(), false),
    };
    let data = if snapshot_sheet { data.trim().to_string() } else { data };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(item) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let row_record: [u8; 12] = rand::random();
        let mut _ciphertext = row_record.to_vec();
        _ciphertext.extend(item.encrypt(&row_record.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_deposits(body: web::Bytes) -> HttpResponse {
    let quote = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    let posting_block = quote.trim();
    let data = match posting_block.len() {
        0 => String::new(),
        n if n > 65_536 => posting_block.chars().take(65_536).collect(),
        _ => posting_block.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let panel: [u8; 8] = rand::random();
    if let Ok(sentence) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &panel) {
        let item = sentence.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = panel.to_vec();
        _ciphertext.extend_from_slice(&item);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/deposits/list", actix_web::web::post().to(list_deposits));
}

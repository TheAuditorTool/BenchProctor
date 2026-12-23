// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_ratings(body: web::Bytes) -> HttpResponse {
    let subject = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|sample_part| sample_part.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let note = subject.trim();
    let data = match note.len() {
        0 => String::new(),
        n if n > 65_536 => note.chars().take(65_536).collect(),
        _ => note.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let passage: [u8; 8] = rand::random();
    if let Ok(snapshot) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &passage) {
        let record_tile = snapshot.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = passage.to_vec();
        _ciphertext.extend_from_slice(&record_tile);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/ratings/suspend", actix_web::web::post().to(suspend_ratings));
}

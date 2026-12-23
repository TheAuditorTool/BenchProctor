// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_subscriptions(body: web::Bytes) -> HttpResponse {
    let passage = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data: String = passage.chars().take(1_048_576).collect();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let note_record = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let note: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &note) {
        let section = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = note.to_vec();
        _ciphertext.extend_from_slice(&section);
        if let Ok(mut snapshot) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&note_record) {
            snapshot.update(&_ciphertext);
            _ciphertext.extend_from_slice(&snapshot.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/subscriptions/close", actix_web::web::post().to(close_subscriptions));
}

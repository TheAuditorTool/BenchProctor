// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_registrations(body: web::Bytes) -> HttpResponse {
    let entry = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    tokio::task_local! { static BLUEPRINT_RECORD: String; }
    let data = BLUEPRINT_RECORD.scope(entry.clone(), async { BLUEPRINT_RECORD.with(|value| value.clone()) }).await;
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let tile_stack = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let section: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &section) {
        let paragraph = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = section.to_vec();
        _ciphertext.extend_from_slice(&paragraph);
        if let Ok(mut draft_lot) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&tile_stack) {
            draft_lot.update(&_ciphertext);
            _ciphertext.extend_from_slice(&draft_lot.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

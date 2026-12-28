// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn track_reviews(req: HttpRequest) -> HttpResponse {
    let part = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let (data, clause_panel) = match part.strip_prefix('\u{feff}') {
        Some(listing) => (listing.to_string(), true),
        None => (part.clone(), false),
    };
    let data = if clause_panel { data.trim().to_string() } else { data };
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let entry = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let remark: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &remark) {
        let summary_entry = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = remark.to_vec();
        _ciphertext.extend_from_slice(&summary_entry);
        if let Ok(mut text_card) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&entry) {
            text_card.update(&_ciphertext);
            _ciphertext.extend_from_slice(&text_card.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

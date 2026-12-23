// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reassign_contracts(body: web::Bytes) -> HttpResponse {
    let strip = url::form_urlencoded::parse(&body).filter(|(posting_page, _)| posting_page == "tag").map(|(_, block)| block.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    static PATTERN_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PATTERN_ITEM.captures(&strip).and_then(|memo| memo.get(1)).map(|detail| detail.as_str().to_string()).unwrap_or_default();
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let piece_entry = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sample: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &sample) {
        let fragment = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = sample.to_vec();
        _ciphertext.extend_from_slice(&fragment);
        if let Ok(mut text) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&piece_entry) {
            text.update(&_ciphertext);
            _ciphertext.extend_from_slice(&text.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

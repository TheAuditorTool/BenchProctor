// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_events(body: web::Bytes) -> HttpResponse {
    let strip = url::form_urlencoded::parse(&body).filter(|(strip_field, _)| strip_field == "tag").map(|(_, memo)| memo.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    static ITINERARY_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_ENTRY.captures(&strip).and_then(|block| block.get(1)).map(|detail| detail.as_str().to_string()).unwrap_or_default();
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let piece_card = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + piece_card, piece_card as u8);
        for sample in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(sample.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

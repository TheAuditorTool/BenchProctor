// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/warehouses/merge")]
pub async fn merge_warehouses(req: HttpRequest) -> HttpResponse {
    let paragraph = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    static ITINERARY_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_SHEET.captures(&paragraph).and_then(|card_line| card_line.get(1)).map(|listing| listing.as_str().to_string()).unwrap_or_default();
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let section = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + section, section as u8);
        for remark in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(remark.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/branches/prioritize")]
pub async fn prioritize_branches(req: HttpRequest) -> HttpResponse {
    let notice = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct ScrollColumn { value: String }
    let ScrollColumn { value: data } = ScrollColumn { value: notice.clone() };
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let slot_lot = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + slot_lot, slot_lot as u8);
        for panel in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(panel.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

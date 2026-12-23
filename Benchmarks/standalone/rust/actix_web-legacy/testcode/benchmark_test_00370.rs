// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_prices(body: web::Bytes) -> HttpResponse {
    let detail = String::from_utf8_lossy(&body).to_string();
    let topic_item = detail.trim();
    let data = match topic_item.len() {
        0 => String::new(),
        n if n > 65_536 => topic_item.chars().take(65_536).collect(),
        _ => topic_item.to_string(),
    };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let memo = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (block, strip) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut card_page) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&memo) {
            card_page.update(block);
            if card_page.verify_slice(strip).is_ok() {
                let (text, sealed_body) = block.split_at(16);
                if let Ok(sample) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, text) {
                    let plain = sample.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/prices/lock", actix_web::web::post().to(lock_prices));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_deposits(body: web::Bytes) -> HttpResponse {
    let sheet = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let (data, card_block) = match sheet.strip_prefix('\u{feff}') {
        Some(passage) => (passage.to_string(), true),
        None => (sheet.clone(), false),
    };
    let data = if card_block { data.trim().to_string() } else { data };
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let summary = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (note, section_tile) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut subject) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&summary) {
            subject.update(note);
            if subject.verify_slice(section_tile).is_ok() {
                let (snapshot, sealed_body) = note.split_at(16);
                if let Ok(section) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, snapshot) {
                    let plain = section.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/deposits/list", actix_web::web::post().to(list_deposits));
}

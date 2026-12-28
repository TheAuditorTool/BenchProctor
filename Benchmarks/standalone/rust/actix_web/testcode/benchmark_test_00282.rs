// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/teams/prioritize")]
pub async fn prioritize_teams(body: web::Bytes) -> HttpResponse {
    let portion = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let data = format!("{:.65535}", portion);
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let subject_record = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (item, text) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut panel) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&subject_record) {
            panel.update(item);
            if panel.verify_slice(text).is_ok() {
                let (row_strip, sealed_body) = item.split_at(16);
                if let Ok(portion_sheet) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, row_strip) {
                    let plain = portion_sheet.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

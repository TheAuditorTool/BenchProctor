// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_subscriptions(body: web::Bytes) -> HttpResponse {
    let entry = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let notice_entry = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&entry).unwrap_or_default();
    if sealed.len() > 48 {
        let (section, paragraph) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut topic_record) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&notice_entry) {
            topic_record.update(section);
            if topic_record.verify_slice(paragraph).is_ok() {
                let (passage_column, sealed_body) = section.split_at(16);
                if let Ok(title_tile) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, passage_column) {
                    let plain = title_tile.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/subscriptions/plan", actix_web::web::post().to(plan_subscriptions));
}

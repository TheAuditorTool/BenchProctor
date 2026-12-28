// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_contracts(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", text.clone())]);
    let data = options["value"].clone();
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sample_slip = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (quote, notice) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut item_lot) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&sample_slip) {
            item_lot.update(quote);
            if item_lot.verify_slice(notice).is_ok() {
                let (panel_entry, sealed_body) = quote.split_at(16);
                if let Ok(cell_part) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, panel_entry) {
                    let plain = cell_part.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

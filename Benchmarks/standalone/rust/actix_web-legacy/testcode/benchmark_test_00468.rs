// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/products/estimate")]
pub async fn estimate_products(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    let data = if field_value.len() <= 65_536 { field_value.clone() } else { field_value.chars().take(65_536).collect() };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let mac_key = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (framed, tag) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut mac) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&mac_key) {
            mac.update(framed);
            if mac.verify_slice(tag).is_ok() {
                let (iv, body) = framed.split_at(16);
                if let Ok(etm) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, iv) {
                    let plain = etm.decrypt_padded_vec_mut::<Pkcs7>(body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

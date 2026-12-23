// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_badges(body: web::Bytes) -> HttpResponse {
    let detail = String::from_utf8_lossy(&body).to_string();
    let row_item = detail.trim();
    let data = match row_item.len() {
        0 => String::new(),
        n if n > 65_536 => row_item.chars().take(65_536).collect(),
        _ => row_item.to_string(),
    };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (text, sealed_body) = sealed.split_at(8);
        if let Ok(strip) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, text) {
            let plain = strip.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/badges/activate", actix_web::web::post().to(activate_badges));
}

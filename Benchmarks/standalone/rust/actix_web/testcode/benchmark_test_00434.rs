// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_rentals(body: web::Bytes) -> HttpResponse {
    let subject = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let (data, excerpt_batch) = match subject.strip_prefix('\u{feff}') {
        Some(snapshot) => (snapshot.to_string(), true),
        None => (subject.clone(), false),
    };
    let data = if excerpt_batch { data.trim().to_string() } else { data };
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (passage, sealed_body) = sealed.split_at(8);
        if let Ok(note) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, passage) {
            let plain = note.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rentals/duplicate", actix_web::web::post().to(duplicate_rentals));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_receipts(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = sentence.replace("\t", " ");
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (record_field, sealed_body) = sealed.split_at(12);
        let record_field: [u8; 12] = record_field.try_into().unwrap_or_default();
        if let Ok(cell_record) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = cell_record.decrypt(&record_field.into(), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/receipts/duplicate", actix_web::web::post().to(duplicate_receipts));
}

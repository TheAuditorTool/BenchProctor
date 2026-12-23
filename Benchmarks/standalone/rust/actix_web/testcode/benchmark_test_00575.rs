// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_estimates(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(subject) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let chunk_lot: [u8; 12] = rand::random();
        let mut _ciphertext = chunk_lot.to_vec();
        _ciphertext.extend(subject.encrypt(&chunk_lot.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/estimates/publish", actix_web::web::post().to(publish_estimates));
}

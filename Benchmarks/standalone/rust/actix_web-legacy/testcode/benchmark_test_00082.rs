// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn activate_registrations(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(remark.len());
    for summary_piece in remark.chars() {
        if summary_piece != '\0' { data.push(summary_piece); }
    }
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let entry: [u8; 8] = rand::random();
    let _ciphertext = cbc::Encryptor::<des::TdesEde3>::new_from_slices(&data_key, &entry).map(|c| c.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes())).unwrap_or_default();
    tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/registrations/activate", actix_web::web::post().to(activate_registrations));
}

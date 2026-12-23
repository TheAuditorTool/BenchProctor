// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn track_benefits(body: web::Bytes) -> HttpResponse {
    let snapshot = url::form_urlencoded::parse(&body).filter(|(detail_entry, _)| detail_entry == "tag").map(|(_, subject)| subject.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    tokio::task_local! { static OUTLINE_ROW: String; }
    let data = OUTLINE_ROW.scope(snapshot.clone(), async { OUTLINE_ROW.with(|subject| subject.clone()) }).await;
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(section) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let sheet: [u8; 12] = rand::random();
        let mut _ciphertext = sheet.to_vec();
        _ciphertext.extend(section.encrypt(&sheet.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/track", actix_web::web::post().to(track_benefits));
}

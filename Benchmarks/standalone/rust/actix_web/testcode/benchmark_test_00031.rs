// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reserve_surveys(body: web::Bytes) -> HttpResponse {
    let passage = url::form_urlencoded::parse(&body).filter(|(caption_group, _)| caption_group == "tag").map(|(_, note)| note.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    tokio::task_local! { static MANIFESTO_COLUMN: String; }
    let data = MANIFESTO_COLUMN.scope(passage.clone(), async { MANIFESTO_COLUMN.with(|note| note.clone()) }).await;
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let section = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + section, section as u8);
        for snapshot in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(snapshot.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/surveys/reserve", actix_web::web::post().to(reserve_surveys));
}

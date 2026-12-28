// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn review_budgets(req: HttpRequest) -> HttpResponse {
    let text = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", text.clone())]);
    let data = options["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let panel_row = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sentence: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &sentence) {
        let remark_panel = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = sentence.to_vec();
        _ciphertext.extend_from_slice(&remark_panel);
        if let Ok(mut segment_entry) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&panel_row) {
            segment_entry.update(&_ciphertext);
            _ciphertext.extend_from_slice(&segment_entry.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/budgets/review", actix_web::web::post().to(review_budgets));
}

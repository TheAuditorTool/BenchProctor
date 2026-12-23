// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn hold_allocations(req: HttpRequest) -> HttpResponse {
    let sheet = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let block_line = sheet.trim();
    let data = match block_line.len() {
        0 => String::new(),
        n if n > 65_536 => block_line.chars().take(65_536).collect(),
        _ => block_line.to_string(),
    };
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let summary: [u8; 8] = rand::random();
    if let Ok(section) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &summary) {
        let passage = section.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = summary.to_vec();
        _ciphertext.extend_from_slice(&passage);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/allocations/hold", actix_web::web::post().to(hold_allocations));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rank_articles(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let section_field = text.trim();
    let data = match section_field.len() {
        0 => String::new(),
        n if n > 65_536 => section_field.chars().take(65_536).collect(),
        _ => section_field.to_string(),
    };
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let sample = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + sample, sample as u8);
        for block in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(block.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/rank", actix_web::web::post().to(rank_articles));
}

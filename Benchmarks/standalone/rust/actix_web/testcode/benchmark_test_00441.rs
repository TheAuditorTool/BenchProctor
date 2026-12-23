// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_invoices(req: HttpRequest) -> HttpResponse {
    let snapshot = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let detail_group = snapshot.trim();
    let data = match detail_group.len() {
        0 => String::new(),
        n if n > 65_536 => detail_group.chars().take(65_536).collect(),
        _ => detail_group.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(summary) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (section, sheet): ([u8; 4], u64) = rand::random();
        let heading_item = Counter64Builder::new().identifier(section).counter(sheet).build();
        let mut passage = data.as_bytes().to_vec();
        if SealingKey::new(summary, heading_item).seal_in_place_append_tag(Aad::empty(), &mut passage).is_ok() {
            let mut _ciphertext = section.to_vec();
            _ciphertext.extend_from_slice(&sheet.to_be_bytes());
            _ciphertext.extend_from_slice(&passage);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/invoices/confirm", actix_web::web::post().to(confirm_invoices));
}

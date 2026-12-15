// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_transfers(req: HttpRequest) -> HttpResponse {
    let forwarded_ip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_ip });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: forwarded_ip.clone() };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey};
    struct OneNonce(Option<[u8; 12]>);
    impl aws_lc_rs::aead::NonceSequence for OneNonce {
        fn advance(&mut self) -> Result<aws_lc_rs::aead::Nonce, aws_lc_rs::error::Unspecified> {
            self.0.take().map(aws_lc_rs::aead::Nonce::assume_unique_for_key).ok_or(aws_lc_rs::error::Unspecified)
        }
    }
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_key) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let _nonce: [u8; 12] = rand::random();
        let mut _sealed = data.as_bytes().to_vec();
        if SealingKey::new(_key, OneNonce(Some(_nonce))).seal_in_place_append_tag(Aad::empty(), &mut _sealed).is_ok() {
            let mut _ciphertext = _nonce.to_vec();
            _ciphertext.extend_from_slice(&_sealed);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

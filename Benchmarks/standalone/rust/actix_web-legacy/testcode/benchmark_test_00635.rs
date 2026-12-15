// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn resume_subscriptions(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cookie_value });
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&cookie_value).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey};
    struct OneNonce(Option<[u8; 12]>);
    impl aws_lc_rs::aead::NonceSequence for OneNonce {
        fn advance(&mut self) -> Result<aws_lc_rs::aead::Nonce, aws_lc_rs::error::Unspecified> {
            self.0.take().map(aws_lc_rs::aead::Nonce::assume_unique_for_key).ok_or(aws_lc_rs::error::Unspecified)
        }
    }
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (nonce, body) = sealed.split_at(12);
        let nonce: [u8; 12] = nonce.try_into().unwrap_or_default();
        if let Ok(key) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut body = body.to_vec();
            if let Ok(plain) = OpeningKey::new(key, OneNonce(Some(nonce))).open_in_place(Aad::empty(), &mut body) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

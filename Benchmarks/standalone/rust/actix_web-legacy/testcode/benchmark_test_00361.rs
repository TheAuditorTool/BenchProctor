// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_vouchers(body: web::Bytes) -> HttpResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let data = graphql_var.replace("\t", " ");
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

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/vouchers/merge", actix_web::web::post().to(merge_vouchers));
}

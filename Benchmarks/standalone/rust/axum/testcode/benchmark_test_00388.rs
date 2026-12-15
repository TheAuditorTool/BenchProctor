// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_ip = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_ip });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(forwarded_ip.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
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
    Json(serde_json::json!({"count": 0})).into_response()
}

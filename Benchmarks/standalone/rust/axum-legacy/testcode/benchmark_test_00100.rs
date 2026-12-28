// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_badges(body: Bytes) -> impl IntoResponse {
    let fragment = url::form_urlencoded::parse(&body).filter(|(block_unit, _)| block_unit == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let mut data = fragment.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(subject) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let outline_card: [u8; 12] = rand::random();
        let mut _ciphertext = outline_card.to_vec();
        _ciphertext.extend(subject.encrypt(aes_gcm::Nonce::from_slice(&outline_card), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_terms(body: Bytes) -> impl IntoResponse {
    let part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|card_part| card_part.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data = part.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let remark: [u8; 8] = rand::random();
    if let Ok(topic) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &remark) {
        let slot = topic.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = remark.to_vec();
        _ciphertext.extend_from_slice(&slot);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/terms/settle", axum::routing::post(settle_terms))
}

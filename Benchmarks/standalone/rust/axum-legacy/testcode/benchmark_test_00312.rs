// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_benefits(body: Bytes) -> impl IntoResponse {
    let fragment = url::form_urlencoded::parse(&body).filter(|(sample_row, _)| sample_row == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let mut data = fragment.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let column = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + column, column as u8);
        for strip in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(strip.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/benefits/create", axum::routing::post(create_benefits))
}

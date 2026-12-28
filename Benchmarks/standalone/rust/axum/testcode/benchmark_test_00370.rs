// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_agreements(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let (data, listing_page) = match posting.strip_prefix('\u{feff}') {
        Some(snapshot) => (snapshot.to_string(), true),
        None => (posting.clone(), false),
    };
    let data = if listing_page { data.trim().to_string() } else { data };
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let block = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + block, block as u8);
        for row in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(row.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/agreements/approve", axum::routing::post(approve_agreements))
}

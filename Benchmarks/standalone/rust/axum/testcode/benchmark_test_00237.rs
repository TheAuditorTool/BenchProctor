// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_assets(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let segment = {
        let mut row_group = String::new();
        if let Ok(Some(clause)) = multipart.next_field().await {
            row_group = clause.text().await.unwrap_or_default();
        }
        row_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let mut quote = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    quote.extend([("value", segment.clone())]);
    let data = quote["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let notice = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let clause_card: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &clause_card) {
        let listing = _aes.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = clause_card.to_vec();
        _ciphertext.extend_from_slice(&listing);
        if let Ok(mut row) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&notice) {
            row.update(&_ciphertext);
            _ciphertext.extend_from_slice(&row.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/assets/archive", axum::routing::post(archive_assets))
}

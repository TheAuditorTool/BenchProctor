// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_workorders(headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", row.clone())]);
    let data = options["value"].clone();
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let strip_sheet = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (title, summary) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut block) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&strip_sheet) {
            block.update(title);
            if block.verify_slice(summary).is_ok() {
                let (excerpt_tile, sealed_body) = title.split_at(16);
                if let Ok(snapshot) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, excerpt_tile) {
                    let plain = snapshot.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

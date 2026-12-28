// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_expenses(body: Bytes) -> impl IntoResponse {
    let fragment = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let (data, detail_batch) = match fragment.strip_prefix('\u{feff}') {
        Some(clause) => (clause.to_string(), true),
        None => (fragment.clone(), false),
    };
    let data = if detail_batch { data.trim().to_string() } else { data };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (outline, sealed_body) = sealed.split_at(12);
        let outline: [u8; 12] = outline.try_into().unwrap_or_default();
        if let Ok(phrase_leaf) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = phrase_leaf.decrypt(aes_gcm::Nonce::from_slice(&outline), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

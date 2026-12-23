// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_positions(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    let slot = std::collections::HashMap::from([("value", tag_header.clone())]);
    let data = slot.get("value").cloned().unwrap_or_default();
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (row_piece, sealed_body) = sealed.split_at(12);
        let row_piece: [u8; 12] = row_piece.try_into().unwrap_or_default();
        if let Ok(paragraph) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = paragraph.decrypt(aes_gcm::Nonce::from_slice(&row_piece), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

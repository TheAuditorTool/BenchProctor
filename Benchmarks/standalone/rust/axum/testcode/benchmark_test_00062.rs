// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_rewards(body: Bytes) -> impl IntoResponse {
    let content = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let (data, section_panel) = match content.strip_prefix('\u{feff}') {
        Some(clause) => (clause.to_string(), true),
        None => (content.clone(), false),
    };
    let data = if section_panel { data.trim().to_string() } else { data };
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (row, sealed_body) = sealed.split_at(8);
        if let Ok(segment) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, row) {
            let plain = segment.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

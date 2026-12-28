// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_trips(headers: HeaderMap) -> impl IntoResponse {
    let passage_field = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = passage_field.replace("\t", " ");
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (content_record, sealed_body) = sealed.split_at(12);
        let content_record: [u8; 12] = content_record.try_into().unwrap_or_default();
        if let Ok(fragment_tile) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = fragment_tile.decrypt(&content_record.into(), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

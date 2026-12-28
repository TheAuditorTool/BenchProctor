// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_grants(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let subject = params.get("id").cloned().unwrap_or_default();
    let data = match subject.chars().next() { Some(_) => subject.clone(), None => "default".to_string() };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (snapshot_tile, sealed_body) = sealed.split_at(12);
        let snapshot_tile: [u8; 12] = snapshot_tile.try_into().unwrap_or_default();
        if let Ok(sheet_stack) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = sheet_stack.decrypt(aes_gcm::Nonce::from_slice(&snapshot_tile), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

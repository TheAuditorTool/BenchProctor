// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_coupons(body: Bytes) -> impl IntoResponse {
    let tile = String::from_utf8_lossy(&body).to_string();
    let record_row = tile.trim();
    let data = match record_row.len() {
        0 => String::new(),
        n if n > 65_536 => record_row.chars().take(65_536).collect(),
        _ => record_row.to_string(),
    };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (topic, sealed_body) = sealed.split_at(8);
        if let Ok(slot) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, topic) {
            let plain = slot.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

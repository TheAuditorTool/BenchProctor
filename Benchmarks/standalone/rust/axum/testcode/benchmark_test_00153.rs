// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_periods(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(quote) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let outline_leaf: [u8; 12] = rand::random();
        let mut _ciphertext = outline_leaf.to_vec();
        _ciphertext.extend(quote.encrypt(&outline_leaf.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

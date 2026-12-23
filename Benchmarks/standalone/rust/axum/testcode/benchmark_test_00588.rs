// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_periods(body: Bytes) -> impl IntoResponse {
    let clause = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|sentence_tile| sentence_tile.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let row = clause.trim();
    let data = match row.len() {
        0 => String::new(),
        n if n > 65_536 => row.chars().take(65_536).collect(),
        _ => row.to_string(),
    };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(notice) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let segment: [u8; 12] = rand::random();
        let mut _ciphertext = segment.to_vec();
        _ciphertext.extend(notice.encrypt(&segment.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

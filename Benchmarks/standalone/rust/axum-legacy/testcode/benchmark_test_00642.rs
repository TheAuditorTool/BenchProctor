// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let tile = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let text_block = tile.trim();
    let data = match text_block.len() {
        0 => String::new(),
        n if n > 65_536 => text_block.chars().take(65_536).collect(),
        _ => text_block.to_string(),
    };
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let remark = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + remark, remark as u8);
        for topic in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(topic.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/fulfillments/track", axum::routing::post(track_fulfillments))
}

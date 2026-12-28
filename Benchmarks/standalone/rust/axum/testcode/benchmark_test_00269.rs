// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_positions() -> impl IntoResponse {
    let posting = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:publish_positions'");
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = posting.as_bytes().to_vec();
        let section_panel = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + section_panel, section_panel as u8);
        for summary in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(summary.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_publish_positions(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let title = form.get("draft").cloned().unwrap_or_default();
    let Ok(card) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if card.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:publish_positions", title]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

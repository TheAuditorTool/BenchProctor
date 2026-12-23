// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_packages() -> impl IntoResponse {
    let notice = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:tally_packages'");
    let data = format!("{:.65535}", notice);
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let remark_column = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + remark_column, remark_column as u8);
        for segment in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(segment.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_tally_packages(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let listing = form.get("draft").cloned().unwrap_or_default();
    let Ok(clause) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if clause.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:tally_packages", listing]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/packages/tally", axum::routing::post(tally_packages)).route("/packages/tally/draft", axum::routing::post(store_tally_packages))
}

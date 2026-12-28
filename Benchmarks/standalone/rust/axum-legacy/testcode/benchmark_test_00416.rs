// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn notify_quotes() -> impl IntoResponse {
    let clause = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:notify_quotes'");
    let mut data = String::with_capacity(clause.len());
    for summary_extent in clause.chars() {
        if summary_extent != '\0' { data.push(summary_extent); }
    }
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let strip: [u8; 8] = rand::random();
    if let Ok(outline) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &strip) {
        let heading = outline.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = strip.to_vec();
        _ciphertext.extend_from_slice(&heading);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_notify_quotes(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let chunk_entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(fragment) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if fragment.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:notify_quotes", chunk_entry]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

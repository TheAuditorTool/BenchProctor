// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_lessons() -> impl IntoResponse {
    let strip = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:hold_lessons'");
    let mut data = String::with_capacity(strip.len());
    for listing_row in strip.chars() {
        if listing_row != '\0' { data.push(listing_row); }
    }
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let heading = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let column: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &column) {
        let fragment_extent = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = column.to_vec();
        _ciphertext.extend_from_slice(&fragment_extent);
        if let Ok(mut excerpt_strip) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&heading) {
            excerpt_strip.update(&_ciphertext);
            _ciphertext.extend_from_slice(&excerpt_strip.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_hold_lessons(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let section_piece = form.get("draft").cloned().unwrap_or_default();
    let Ok(fragment_block) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if fragment_block.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:hold_lessons", section_piece]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

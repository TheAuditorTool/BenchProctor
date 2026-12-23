// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_receipts() -> impl IntoResponse {
    let quote = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reopen_receipts'");
    let data = format!("{:.65535}", quote);
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(title_sheet) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (content, segment): ([u8; 4], u64) = rand::random();
        let clause = Counter64Builder::new().identifier(content).counter(segment).build();
        let mut sentence_record = data.as_bytes().to_vec();
        if SealingKey::new(title_sheet, clause).seal_in_place_append_tag(Aad::empty(), &mut sentence_record).is_ok() {
            let mut _ciphertext = content.to_vec();
            _ciphertext.extend_from_slice(&segment.to_be_bytes());
            _ciphertext.extend_from_slice(&sentence_record);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_reopen_receipts(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let notice = form.get("draft").cloned().unwrap_or_default();
    let Ok(listing) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if listing.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reopen_receipts", notice]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

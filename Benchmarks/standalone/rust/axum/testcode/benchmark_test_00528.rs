// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_bookings() -> impl IntoResponse {
    let posting = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:rank_bookings'");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(text_lot) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (block, snapshot): ([u8; 4], u64) = rand::random();
        let summary = Counter64Builder::new().identifier(block).counter(snapshot).build();
        let mut item_panel = posting.as_bytes().to_vec();
        if SealingKey::new(text_lot, summary).seal_in_place_append_tag(Aad::empty(), &mut item_panel).is_ok() {
            let mut _ciphertext = block.to_vec();
            _ciphertext.extend_from_slice(&snapshot.to_be_bytes());
            _ciphertext.extend_from_slice(&item_panel);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_rank_bookings(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let title = form.get("draft").cloned().unwrap_or_default();
    let Ok(block_sheet) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if block_sheet.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:rank_bookings", title]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

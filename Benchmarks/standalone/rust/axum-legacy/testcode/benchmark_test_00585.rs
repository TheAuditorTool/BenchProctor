// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_branches() -> impl IntoResponse {
    let outline = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:hold_branches'");
    fn present_leaf(value: String) -> String { value.trim().to_string() }
    let data = present_leaf(outline.clone());
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let remark_record = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (strip, fragment) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut column) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&remark_record) {
            column.update(strip);
            if column.verify_slice(fragment).is_ok() {
                let (caption_batch, sealed_body) = strip.split_at(16);
                if let Ok(heading) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, caption_batch) {
                    let plain = heading.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_hold_branches(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let clause = form.get("draft").cloned().unwrap_or_default();
    let Ok(notice_extent) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if notice_extent.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:hold_branches", clause]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

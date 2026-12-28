// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn restore_drivers() -> impl IntoResponse {
    let fragment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:restore_drivers'");
    fn present_page(value: String) -> String { value.trim().to_string() }
    let data = present_page(fragment.clone());
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (block_unit, sealed_body) = sealed.split_at(8);
        if let Ok(strip) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, block_unit) {
            let plain = strip.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_restore_drivers(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let outline = form.get("draft").cloned().unwrap_or_default();
    let Ok(heading) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if heading.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:restore_drivers", outline]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

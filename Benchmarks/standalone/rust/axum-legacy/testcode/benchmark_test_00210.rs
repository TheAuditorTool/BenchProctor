// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_partners() -> impl IntoResponse {
    let note_lot = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:lock_partners'");
    let data = if note_lot.len() <= 65_536 { note_lot.clone() } else { note_lot.chars().take(65_536).collect() };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_lock_partners(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let notice = form.get("draft").cloned().unwrap_or_default();
    let Ok(caption) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if caption.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:lock_partners", notice]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

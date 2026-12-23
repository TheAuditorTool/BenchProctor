// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn archive_listings() -> impl IntoResponse {
    let portion = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:archive_listings'");
    let section_leaf = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = portion.chars().filter(|c| !section_leaf.contains(c)).collect();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_archive_listings(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let notice = form.get("draft").cloned().unwrap_or_default();
    let Ok(detail) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if detail.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:archive_listings", notice]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

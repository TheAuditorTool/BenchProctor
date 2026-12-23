// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_bookings() -> impl IntoResponse {
    let fragment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_bookings'");
    let data = format!("{:.65535}", fragment);
    static SERIES_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !SERIES_BATCH.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_update_bookings(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let tile_block = form.get("draft").cloned().unwrap_or_default();
    let Ok(excerpt) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if excerpt.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_bookings", tile_block]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

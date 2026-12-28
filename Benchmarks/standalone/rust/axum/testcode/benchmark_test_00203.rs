// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_kits() -> impl IntoResponse {
    let element = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:confirm_kits'");
    let (data, block_extent) = match element.strip_prefix('\u{feff}') {
        Some(segment) => (segment.to_string(), true),
        None => (element.clone(), false),
    };
    let data = if block_extent { data.trim().to_string() } else { data };
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_confirm_kits(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = form.get("draft").cloned().unwrap_or_default();
    let Ok(record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:confirm_kits", excerpt]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

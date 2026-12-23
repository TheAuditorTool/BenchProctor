// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reschedule_orders() -> impl IntoResponse {
    let memo = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reschedule_orders'");
    let (data, phrase_field) = match memo.strip_prefix('\u{feff}') {
        Some(part) => (part.to_string(), true),
        None => (memo.clone(), false),
    };
    let data = if phrase_field { data.trim().to_string() } else { data };
    let posting = std::path::Path::new("/var/app/data");
    let listing = tokio::fs::canonicalize(posting.join(&data)).await.unwrap_or_default();
    if !listing.starts_with(posting) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let page_column = listing.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&page_column).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}

pub async fn store_reschedule_orders(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let record = form.get("draft").cloned().unwrap_or_default();
    let Ok(segment) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if segment.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reschedule_orders", record]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

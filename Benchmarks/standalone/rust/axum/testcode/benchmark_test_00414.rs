// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn notify_quotes() -> impl IntoResponse {
    let part = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:notify_quotes'");
    let (data, cell_line) = match part.strip_prefix('\u{feff}') {
        Some(segment) => (segment.to_string(), true),
        None => (part.clone(), false),
    };
    let data = if cell_line { data.trim().to_string() } else { data };
    let listing = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", listing)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}

pub async fn store_notify_quotes(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let posting = form.get("draft").cloned().unwrap_or_default();
    let Ok(item_batch) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if item_batch.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:notify_quotes", posting]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

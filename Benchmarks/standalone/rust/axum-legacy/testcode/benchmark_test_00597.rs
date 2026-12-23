// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_segments() -> impl IntoResponse {
    let title = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:summarize_segments'");
    let data = match title.chars().next() { Some(_) => title.clone(), None => "default".to_string() };
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_summarize_segments(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let tile_extent = form.get("draft").cloned().unwrap_or_default();
    let Ok(heading) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if heading.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:summarize_segments", tile_extent]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

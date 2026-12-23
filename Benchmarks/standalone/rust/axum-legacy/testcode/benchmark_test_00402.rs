// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn create_guests() -> impl IntoResponse {
    let page = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:create_guests'");
    let data = page.replace("\t", " ");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_create_guests(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let column_card = form.get("draft").cloned().unwrap_or_default();
    let Ok(piece) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if piece.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:create_guests", column_card]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

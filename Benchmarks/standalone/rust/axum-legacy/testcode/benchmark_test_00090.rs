// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_locations() -> impl IntoResponse {
    let piece = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:split_locations'");
    let data = format!("{:.65535}", piece);
    let quote_page = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", quote_page)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_split_locations(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let title = form.get("draft").cloned().unwrap_or_default();
    let Ok(page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:split_locations", title]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

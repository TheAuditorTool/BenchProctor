// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn approve_itineraries() -> impl IntoResponse {
    let caption = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:approve_itineraries'");
    let mut data = String::with_capacity(caption.len());
    for ch in caption.chars() {
        if ch != '\0' { data.push(ch); }
    }
    Command::new("echo").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_approve_itineraries(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let listing_card = form.get("draft").cloned().unwrap_or_default();
    let Ok(paragraph) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if paragraph.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:approve_itineraries", listing_card]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

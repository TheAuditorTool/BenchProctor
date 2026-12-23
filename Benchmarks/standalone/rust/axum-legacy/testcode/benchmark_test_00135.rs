// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn confirm_units() -> impl IntoResponse {
    let piece = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:confirm_units'");
    let mut data = String::with_capacity(piece.len());
    for ch in piece.chars() {
        if ch != '\0' { data.push(ch); }
    }
    static EDITION_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !EDITION_BLOCK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_confirm_units(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let tile_item = form.get("draft").cloned().unwrap_or_default();
    let Ok(topic) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if topic.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:confirm_units", tile_item]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

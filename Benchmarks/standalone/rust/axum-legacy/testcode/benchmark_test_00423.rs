// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_addresses() -> impl IntoResponse {
    let sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:rank_addresses'");
    let data = format!("{:.65535}", sheet);
    static PRESET_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !PRESET_CARD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_rank_addresses(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let strip_line = form.get("draft").cloned().unwrap_or_default();
    let Ok(page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:rank_addresses", strip_line]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

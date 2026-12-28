// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_vendors(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(topic) = params.get("direction").cloned() {
        static ROSTER_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ROSTER_EXTENT.is_match(&topic) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", topic);
    }
    let chunk_row = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:update_vendors'");
    let data: String = chunk_row.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| chunk_row.clone());
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_update_vendors(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let record = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:update_vendors", record]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

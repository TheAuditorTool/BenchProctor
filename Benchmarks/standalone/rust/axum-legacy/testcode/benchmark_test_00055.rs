// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_subscriptions() -> impl IntoResponse {
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:approve_subscriptions'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: entry.clone() };
    static PRESET_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PRESET_ENTRY.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_approve_subscriptions(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let outline_entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(row) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if row.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:approve_subscriptions", outline_entry]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

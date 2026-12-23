// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_balances() -> impl IntoResponse {
    let memo = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:lock_balances'");
    let data = memo.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static PRESET_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PRESET_BLOCK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_lock_balances(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let piece_field = form.get("draft").cloned().unwrap_or_default();
    let Ok(clause) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if clause.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:lock_balances", piece_field]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_leases() -> impl IntoResponse {
    let sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:plan_leases'");
    struct LogbookStrip { payload: String, received_bytes: usize }
    fn restate_sheet(summary_stack: LogbookStrip) -> String { if summary_stack.received_bytes > 1_048_576 { String::new() } else { summary_stack.payload } }
    let data = restate_sheet(LogbookStrip { received_bytes: sheet.len(), payload: sheet.clone() });
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_plan_leases(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let segment = form.get("draft").cloned().unwrap_or_default();
    let Ok(column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:plan_leases", segment]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

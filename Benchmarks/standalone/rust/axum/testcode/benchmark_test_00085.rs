// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_workorders() -> impl IntoResponse {
    let column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:finalize_workorders'");
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", column).ok();
    static SCHEME_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !SCHEME_GROUP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_finalize_workorders(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let snapshot_card = form.get("draft").cloned().unwrap_or_default();
    let Ok(summary_slip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if summary_slip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:finalize_workorders", snapshot_card]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

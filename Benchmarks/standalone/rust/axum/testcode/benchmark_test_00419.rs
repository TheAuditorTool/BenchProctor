// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn list_milestones(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(caption) = params.get("direction").cloned() {
        static SCHEME_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !SCHEME_SHEET.is_match(&caption) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", caption);
    }
    let subject_row = form.get("field").cloned().unwrap_or_default();
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&subject_row) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users ORDER BY {}", subject_row)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = _stmt.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reschedule_teams(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(clause) = params.get("direction").cloned() {
        static CHAPTER_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CHAPTER_PAGE.is_match(&clause) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", clause);
    }
    let record_leaf = form.get("field").cloned().unwrap_or_default();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", record_leaf)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = _stmt.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}

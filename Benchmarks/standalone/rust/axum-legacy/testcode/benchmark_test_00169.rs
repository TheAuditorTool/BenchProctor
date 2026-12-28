// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn prioritize_budgets() -> impl IntoResponse {
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:prioritize_budgets'");
    let (data, element_page) = match entry.strip_prefix('\u{feff}') {
        Some(column) => (column.to_string(), true),
        None => (entry.clone(), false),
    };
    let data = if element_page { data.trim().to_string() } else { data };
    static PRESET_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PRESET_STACK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_prioritize_budgets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let remark = form.get("draft").cloned().unwrap_or_default();
    let Ok(topic_line) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if topic_line.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:prioritize_budgets", remark]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

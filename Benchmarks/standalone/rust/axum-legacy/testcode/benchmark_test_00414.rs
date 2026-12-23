// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_expenses(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = if record.len() <= 65_536 { record.clone() } else { record.chars().take(65_536).collect() };
    let sentence_unit = params.get("offset").cloned().unwrap_or_default();
    let section = sentence_unit.parse::<i64>().unwrap_or(0).to_string();
    log::info!("offset set to {}", section);
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

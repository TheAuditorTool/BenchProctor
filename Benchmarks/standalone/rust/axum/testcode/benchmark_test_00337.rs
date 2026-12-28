// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_drivers(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let slot = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = path_value.chars().filter(|c| !slot.contains(c)).collect();
    if let Some(passage_record) = params.get("direction").cloned() {
        static SCHEME_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !SCHEME_STACK.is_match(&passage_record) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("direction={}", passage_record));
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row("SELECT id, name FROM users WHERE name = :name", rusqlite::named_params! { ":name": data }, |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

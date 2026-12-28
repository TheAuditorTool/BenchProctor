// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_invoices(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(snapshot) = params.get("folder").cloned() {
        let row_lot = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let slot = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|item| item.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![snapshot, row_lot], |entry| entry.get::<_, i64>(0))).unwrap_or(0);
        if slot == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", snapshot);
    }
    let notice_strip = path_id.clone();
    static ROSTER_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ROSTER_ENTRY.captures(&notice_strip).and_then(|field| field.get(1)).map(|passage| passage.as_str().to_string()).unwrap_or_default();
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

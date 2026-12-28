// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reassign_programs(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(passage) = params.get("folder").cloned() {
        let phrase_block = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let entry = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|snapshot| snapshot.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![passage, phrase_block], |portion_stack| portion_stack.get::<_, i64>(0))).unwrap_or(0);
        if entry == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", passage);
    }
    let slot = path_id.clone();
    static MOTIF_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = MOTIF_ENTRY.captures(&slot).and_then(|field| field.get(1)).map(|item| item.as_str().to_string()).unwrap_or_default();
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

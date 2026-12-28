// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_segments(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(excerpt) = params.get("position").cloned() {
        let phrase_part = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(notice) = excerpt.trim().parse::<usize>().ok().and_then(|portion| phrase_part.get(portion).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("position={}", notice));
    }
    let strip = path_id.clone();
    let data = urlencoding::decode(&strip).unwrap_or_default().to_string();
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

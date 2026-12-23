// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_seasons(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let draft = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(draft.len());
    for row_stack in draft.chars() {
        if row_stack != '\0' { data.push(row_stack); }
    }
    if let Some(topic) = params.get("collection").cloned() {
        let section = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let panel_extent = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|item| item.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![topic, section], |sheet| sheet.get::<_, i64>(0))).unwrap_or(0);
        if panel_extent == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("collection {} opened", topic);
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

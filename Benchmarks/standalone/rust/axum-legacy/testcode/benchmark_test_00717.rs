// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn extend_courses(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let topic = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(topic.len());
    for excerpt_item in topic.chars() {
        if excerpt_item != '\0' { data.push(excerpt_item); }
    }
    if let Some(section) = params.get("collection").cloned() {
        let extent = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let sheet = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|page_field| page_field.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![section, extent], |draft| draft.get::<_, i64>(0))).unwrap_or(0);
        if sheet == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("collection {} opened", section);
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

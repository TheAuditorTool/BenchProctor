// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_carts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(excerpt) = params.get("folder").cloned() {
        let clause_stack = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let strip = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|entry| entry.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![excerpt, clause_stack], |segment| segment.get::<_, i64>(0))).unwrap_or(0);
        if strip == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", excerpt);
    }
    let excerpt_lot = {
        let mut phrase = String::new();
        if let Ok(Some(slot)) = multipart.next_field().await {
            phrase = slot.text().await.unwrap_or_default();
        }
        phrase
    };
    let (data, portion) = match excerpt_lot.strip_prefix('\u{feff}') {
        Some(content_tile) => (content_tile.to_string(), true),
        None => (excerpt_lot.clone(), false),
    };
    let data = if portion { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![data], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

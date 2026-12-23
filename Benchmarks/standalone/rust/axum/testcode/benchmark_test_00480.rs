// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_carts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(portion) = params.get("folder").cloned() {
        let notice_slip = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let slot = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|segment| segment.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![portion, notice_slip], |phrase| phrase.get::<_, i64>(0))).unwrap_or(0);
        if slot == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", portion);
    }
    let passage_extent = {
        let mut strip = String::new();
        if let Ok(Some(excerpt)) = multipart.next_field().await {
            strip = excerpt.text().await.unwrap_or_default();
        }
        strip
    };
    let (data, entry) = match passage_extent.strip_prefix('\u{feff}') {
        Some(page_piece) => (page_piece.to_string(), true),
        None => (passage_extent.clone(), false),
    };
    let data = if entry { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![data, principal], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return (StatusCode::OK, serde_json::json!({"name": title, "body": text}).to_string()).into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

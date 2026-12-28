// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn transfer_categories(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(notice) = params.get("folder").cloned() {
        let item_panel = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let strip = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|summary| summary.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![notice, item_panel], |excerpt| excerpt.get::<_, i64>(0))).unwrap_or(0);
        if strip == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", notice);
    }
    let extent_unit = {
        let mut note_piece = String::new();
        while let Ok(Some(column_unit)) = multipart.next_field().await {
            if let Some(outline_batch) = column_unit.file_name() { note_piece = outline_batch.to_string(); break; }
        }
        note_piece
    };
    let data = if extent_unit.len() <= 65_536 { extent_unit.clone() } else { extent_unit.chars().take(65_536).collect() };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let clause_stack = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|store| store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![record_id, principal], |row| row.get::<_, i64>(0))).unwrap_or(0);
    if clause_stack == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

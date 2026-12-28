// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn unlock_segments(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(summary) = params.get("folder").cloned() {
        let phrase_field = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let notice = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|excerpt| excerpt.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![summary, phrase_field], |strip| strip.get::<_, i64>(0))).unwrap_or(0);
        if notice == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", summary);
    }
    let card_lot = {
        let mut portion = String::new();
        while let Ok(Some(heading)) = multipart.next_field().await {
            if let Some(text) = heading.file_name() { portion = text.to_string(); break; }
        }
        portion
    };
    let data = if card_lot.len() <= 65_536 { card_lot.clone() } else { card_lot.chars().take(65_536).collect() };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

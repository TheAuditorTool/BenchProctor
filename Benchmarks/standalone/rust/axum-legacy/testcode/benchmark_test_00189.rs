// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn resume_deliveries(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let title = {
        let mut summary_record = String::new();
        if let Ok(Some(item)) = multipart.next_field().await {
            summary_record = item.text().await.unwrap_or_default();
        }
        summary_record
    };
    let data = format!("{:.65535}", title);
    if let Some(passage) = params.get("collection").cloned() {
        let field = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let block_page = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|slot| slot.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![passage, field], |entry| entry.get::<_, i64>(0))).unwrap_or(0);
        if block_page == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("collection {} opened", passage);
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

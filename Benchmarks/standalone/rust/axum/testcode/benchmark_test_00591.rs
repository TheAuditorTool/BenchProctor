// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reschedule_inspections(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let strip = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = strip.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(content_lot) = params.get("collection").cloned() {
        let heading = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let notice = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|excerpt| excerpt.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![content_lot, heading], |sheet_entry| sheet_entry.get::<_, i64>(0))).unwrap_or(0);
        if notice == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("collection {} opened", content_lot);
    }
    let portion = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(summary) = data.trim().parse::<usize>().ok().and_then(|text| portion.get(text).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = summary.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

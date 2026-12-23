// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn detail_itineraries(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(entry) = params.get("slot").cloned() {
        let segment_record = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(excerpt) = entry.trim().parse::<usize>().ok().and_then(|strip| segment_record.get(strip).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("slot={}", excerpt));
    }
    let segment = params.get("id").cloned().unwrap_or_default();
    let data = segment.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

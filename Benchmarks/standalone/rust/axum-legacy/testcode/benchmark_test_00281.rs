// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn transfer_rentals(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(extent) = params.get("folder").cloned() {
        let listing_row = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let item = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|topic| topic.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![extent, listing_row], |sheet| sheet.get::<_, i64>(0))).unwrap_or(0);
        if item == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("folder {} opened", extent);
    }
    let page_strip = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut field = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    field.extend([("value", page_strip.clone())]);
    let data = field["value"].clone();
    let section = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(draft) = data.trim().parse::<usize>().ok().and_then(|sentence_item| section.get(sentence_item).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = draft.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

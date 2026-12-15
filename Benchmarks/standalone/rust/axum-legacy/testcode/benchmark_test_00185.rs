// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn confirm_trips(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data: String = user_id.chars().take(1_048_576).collect();
    let owned_records = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(owned_record) = data.trim().parse::<usize>().ok().and_then(|position| owned_records.get(position).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = owned_record.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    return ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response();
}

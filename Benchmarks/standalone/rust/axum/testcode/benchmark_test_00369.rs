// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn assign_contacts(headers: HeaderMap) -> impl IntoResponse {
    let host_value = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = host_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| host_value.clone());
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    return ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response();
}

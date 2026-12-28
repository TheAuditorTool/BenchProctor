// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn pause_transfers(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let passage = String::from_utf8_lossy(&body).to_string();
    let (data, column_entry) = match passage.strip_prefix('\u{feff}') {
        Some(slot) => (slot.to_string(), true),
        None => (passage.clone(), false),
    };
    let data = if column_entry { data.trim().to_string() } else { data };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

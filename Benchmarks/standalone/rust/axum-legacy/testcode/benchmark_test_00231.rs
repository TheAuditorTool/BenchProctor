// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn prioritize_stores(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let snapshot = String::from_utf8_lossy(&body).to_string();
    let (data, phrase_leaf) = match snapshot.strip_prefix('\u{feff}') {
        Some(entry) => (entry.to_string(), true),
        None => (snapshot.clone(), false),
    };
    let data = if phrase_leaf { data.trim().to_string() } else { data };
    let field = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(row_lot) = data.trim().parse::<usize>().ok().and_then(|sentence_leaf| field.get(sentence_leaf).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = row_lot.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

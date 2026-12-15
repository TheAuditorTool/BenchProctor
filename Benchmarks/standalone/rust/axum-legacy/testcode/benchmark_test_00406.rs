// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn batch_allocations(Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = path_value.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    if !crate::shared::user_has_role(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return (StatusCode::FORBIDDEN, "").into_response(); }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    return ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response();
}

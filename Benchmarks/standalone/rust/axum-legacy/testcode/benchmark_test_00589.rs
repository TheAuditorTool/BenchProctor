// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn finalize_refunds(Query(params): Query<HashMap<String, String>>, headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(snapshot) = params.get("slot").cloned() {
        let draft_panel = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
        let Some(title) = snapshot.trim().parse::<usize>().ok().and_then(|passage| draft_panel.get(passage).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        log::info!("slot set to {}", title);
    }
    let summary_sheet = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary_sheet });
    let item = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = summary_sheet.chars().filter(|c| !item.contains(c)).collect();
    let record_piece = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(block_leaf) = data.trim().parse::<usize>().ok().and_then(|column_row| record_piece.get(column_row).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = block_leaf.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

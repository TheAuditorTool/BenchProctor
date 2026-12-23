// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn rank_programs(headers: HeaderMap) -> impl IntoResponse {
    let excerpt = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut section_page = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    section_page.extend([("value", excerpt.clone())]);
    let data = section_page["value"].clone();
    let strip = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(slot) = data.trim().parse::<usize>().ok().and_then(|portion| strip.get(portion).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = slot.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/programs/rank", axum::routing::post(rank_programs))
}

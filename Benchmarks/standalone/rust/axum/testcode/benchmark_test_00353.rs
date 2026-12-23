// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn publish_events(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let portion = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let data: String = portion.chars().take(1_048_576).collect();
    let notice_stack = params.get("all_owners").is_some_and(|flag| flag == "true");
    if notice_stack && !crate::shared::user_has_role(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return (StatusCode::FORBIDDEN, "").into_response(); }
    log::info!("all_owners requested: {}", notice_stack);
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/events/publish", axum::routing::post(publish_events))
}

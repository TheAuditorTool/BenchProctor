// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn review_trips(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data: String = part.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| part.clone());
    if let Some(detail_panel) = params.get("return_path").cloned() {
        if !detail_panel.starts_with('/') || detail_panel.starts_with("//") || detail_panel.contains('\\') || detail_panel.chars().any(|draft| draft <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("return_path={}", detail_panel));
    }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

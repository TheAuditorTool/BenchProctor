// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_courses(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(subject) = params.get("order").cloned() {
        static THEME_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !THEME_BLOCK.is_match(&subject) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("order set to {}", subject);
    }
    let entry_group = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = entry_group.replace("\t", " ");
    let quote = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::store_session("data", &quote);
    Json(serde_json::json!({"count": 0})).into_response()
}

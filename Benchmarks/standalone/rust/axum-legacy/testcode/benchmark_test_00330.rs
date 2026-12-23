// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_tickets(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = accept_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| accept_value.clone());
    if let Some(cell) = params.get("group").cloned() {
        static ROSTER_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ROSTER_PANEL.is_match(&cell) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("group set to {}", cell);
    }
    static PRESET_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PRESET_PIECE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}

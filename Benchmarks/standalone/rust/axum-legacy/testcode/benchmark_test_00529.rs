// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn archive_tasks(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = accept_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| accept_value.clone());
    if let Some(portion) = params.get("group").cloned() {
        static ROSTER_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ROSTER_ROW.is_match(&portion) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("group set to {}", portion);
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}

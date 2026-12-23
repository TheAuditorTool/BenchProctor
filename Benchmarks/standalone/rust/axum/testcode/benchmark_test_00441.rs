// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_budgets(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(memo) = params.get("stylesheet").cloned() {
        let slot_block = std::path::Path::new(&memo).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", slot_block)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let segment = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let mut fragment = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    fragment.extend([("value", segment.clone())]);
    let data = fragment["value"].clone();
    static VARIANT_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !VARIANT_STACK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/budgets/schedule", axum::routing::post(schedule_budgets))
}

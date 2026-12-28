// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pause_forecasts(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let portion_tile = params.get("id").cloned().unwrap_or_default();
    static SERIES_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !SERIES_SLIP.is_match(&portion_tile) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", portion_tile)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

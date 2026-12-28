// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_enrollments(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(content) = params.get("view").cloned() {
        static ALMANAC_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !ALMANAC_STACK.is_match(&content) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("view set to {}", content);
    }
    let snapshot_lot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = snapshot_lot.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/enrollments/reopen", axum::routing::post(reopen_enrollments))
}

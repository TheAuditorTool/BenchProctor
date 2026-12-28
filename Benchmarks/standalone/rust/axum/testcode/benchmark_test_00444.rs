// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_vehicles(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(clause) = params.get("order").cloned() {
        static THEME_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !THEME_SLIP.is_match(&clause) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("order set to {}", clause);
    }
    let fragment_column = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = fragment_column.replace("\t", " ");
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}

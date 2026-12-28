// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_donations(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(column.len());
    for posting_record in column.chars() {
        if posting_record != '\0' { data.push(posting_record); }
    }
    if let Some(snapshot) = params.get("direction").cloned() {
        static MOTIF_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !MOTIF_EXTENT.is_match(&snapshot) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", snapshot);
    }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

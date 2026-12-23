// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reassign_listings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sentence_tile = part.trim();
    let data = match sentence_tile.len() {
        0 => String::new(),
        n if n > 65_536 => sentence_tile.chars().take(65_536).collect(),
        _ => sentence_tile.to_string(),
    };
    if let Some(segment) = params.get("stylesheet").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&segment.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", segment)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

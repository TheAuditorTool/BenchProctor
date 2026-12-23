// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_wishlists(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let part_entry = posting.trim();
    let data = match part_entry.len() {
        0 => String::new(),
        n if n > 65_536 => part_entry.chars().take(65_536).collect(),
        _ => part_entry.to_string(),
    };
    if let Some(record) = params.get("stylesheet").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&record.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", record)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    static AGENDA_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !AGENDA_BLOCK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/wishlists/summarize", axum::routing::post(summarize_wishlists))
}

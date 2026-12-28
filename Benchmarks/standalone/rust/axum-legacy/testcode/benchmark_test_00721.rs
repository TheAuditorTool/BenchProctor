// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_locations(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let snapshot = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(snapshot.len());
    for row_piece in snapshot.chars() {
        if row_piece != '\0' { data.push(row_piece); }
    }
    if let Some(column) = params.get("direction").cloned() {
        static ALMANAC_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ALMANAC_ENTRY.is_match(&column) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", column);
    }
    let detail_page = std::path::Path::new("/var/app/data");
    let tile_item = tokio::fs::canonicalize(detail_page.join(&data)).await.unwrap_or_default();
    if !tile_item.starts_with(detail_page) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let snapshot_tile = tile_item.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &snapshot_tile).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/locations/rate", axum::routing::post(rate_locations))
}

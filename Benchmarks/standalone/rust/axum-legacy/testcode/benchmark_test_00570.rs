// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_ratings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(page) = params.get("direction").cloned() {
        static ALMANAC_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ALMANAC_LOT.is_match(&page) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("direction={}", page));
    }
    let text_block = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = text_block.replace("\t", " ");
    let sheet = std::path::Path::new("/var/app/data");
    let tile = tokio::fs::canonicalize(sheet.join(&data)).await.unwrap_or_default();
    if !tile.starts_with(sheet) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let title = tile.to_string_lossy().to_string();
    tokio::fs::copy(&title, "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

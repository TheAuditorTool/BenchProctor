// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn hold_drivers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(passage) = params.get("tab").cloned() {
        static VARIANT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
        if !VARIANT_ROW.is_match(&passage) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("tab set to {}", passage);
    }
    let cell_card = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = cell_card.replace("\t", " ");
    let field = std::path::Path::new("/var/app/data");
    let sample_page = tokio::fs::canonicalize(field.join(&data)).await.unwrap_or_default();
    if !sample_page.starts_with(field) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let extent_item = sample_page.to_string_lossy().to_string();
    tokio::fs::copy(&extent_item, "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

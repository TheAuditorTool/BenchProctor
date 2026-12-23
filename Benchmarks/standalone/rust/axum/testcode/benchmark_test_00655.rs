// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_vouchers(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(fragment) = params.get("group").cloned() {
        static THEME_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !THEME_PANEL.is_match(&fragment) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("group set to {}", fragment);
    }
    let segment_block = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data: String = segment_block.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| segment_block.clone());
    let segment = "/var/app/data";
    let posting = tokio::fs::canonicalize(format!("{}/{}", segment, data)).await.unwrap_or_default();
    if !posting.starts_with(segment) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let listing = posting.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &listing).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

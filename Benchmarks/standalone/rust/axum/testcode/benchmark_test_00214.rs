// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_badges(headers: HeaderMap) -> impl IntoResponse {
    let passage = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", passage).ok();
    let content_part = "/var/app/data";
    let clause = tokio::fs::canonicalize(format!("{}/{}", content_part, data)).await.unwrap_or_default();
    if !clause.starts_with(content_part) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let draft = clause.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &draft).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

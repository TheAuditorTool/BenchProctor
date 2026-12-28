// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_inspections(headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let caption_page = "/var/app/data";
    let heading = tokio::fs::canonicalize(format!("{}/{}", caption_page, remark)).await.unwrap_or_default();
    if !heading.starts_with(caption_page) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let sheet_column = heading.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &sheet_column).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

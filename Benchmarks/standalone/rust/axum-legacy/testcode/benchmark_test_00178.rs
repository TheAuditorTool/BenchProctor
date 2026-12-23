// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_tours(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let record_row = notice.trim();
    let data = match record_row.len() {
        0 => String::new(),
        n if n > 65_536 => record_row.chars().take(65_536).collect(),
        _ => record_row.to_string(),
    };
    let sheet = std::path::Path::new("/var/app/data");
    let page = tokio::fs::canonicalize(sheet.join(&data)).await.unwrap_or_default();
    if !page.starts_with(sheet) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let tile = page.to_string_lossy().to_string();
    tokio::fs::write(&tile, "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

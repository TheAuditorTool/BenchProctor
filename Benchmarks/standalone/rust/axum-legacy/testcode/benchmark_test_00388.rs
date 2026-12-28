// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn archive_registrations(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(column) = params.get("preview").cloned() {
        let segment_page = std::path::Path::new("/var/app/data");
        let remark = tokio::fs::canonicalize(segment_page.join(&column)).await.unwrap_or_default();
        if !remark.starts_with(segment_page) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let entry = remark.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&entry).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

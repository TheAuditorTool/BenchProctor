// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_timesheets(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(posting) = params.get("cover").cloned() {
        let fragment_column = "/var/app/data";
        let segment = tokio::fs::canonicalize(format!("{}/{}", fragment_column, posting)).await.unwrap_or_default();
        if !segment.starts_with(fragment_column) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let memo = segment.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&memo).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let part = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", part);
    let row_group = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", row_group)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

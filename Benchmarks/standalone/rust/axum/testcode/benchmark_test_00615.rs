// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn merge_branches(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(listing) = params.get("preview").cloned() {
        let notice_tile = std::path::Path::new("/var/app/data");
        let fragment = tokio::fs::canonicalize(notice_tile.join(&listing)).await.unwrap_or_default();
        if !fragment.starts_with(notice_tile) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let memo = fragment.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&memo).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let segment = params.get("id").cloned().unwrap_or_default();
    struct LogbookItem { value: String }
    let LogbookItem { value: data } = LogbookItem { value: segment.clone() };
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

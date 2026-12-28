// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_suppliers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(outline) = params.get("preview").cloned() {
        let clause_field = std::path::Path::new("/var/app/data");
        let snapshot = tokio::fs::canonicalize(clause_field.join(&outline)).await.unwrap_or_default();
        if !snapshot.starts_with(clause_field) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let strip = snapshot.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&strip).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let column_page = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", column_page)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

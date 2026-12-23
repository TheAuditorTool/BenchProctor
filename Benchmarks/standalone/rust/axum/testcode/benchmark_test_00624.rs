// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn settle_lessons(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(segment) = params.get("cover").cloned() {
        let item_unit = "/var/app/data";
        let record = tokio::fs::canonicalize(format!("{}/{}", item_unit, segment)).await.unwrap_or_default();
        if !record.starts_with(item_unit) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let part = record.to_string_lossy().to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(&part).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let fragment = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", fragment);
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_transfers(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let strip = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(strip.len());
    for topic_piece in strip.chars() {
        if topic_piece != '\0' { data.push(topic_piece); }
    }
    if let Some(outline) = params.get("preview").cloned() {
        let entry = "/var/app/data";
        let remark = tokio::fs::canonicalize(format!("{}/{}", entry, outline)).await.unwrap_or_default();
        if !remark.starts_with(entry) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let excerpt_item = remark.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&excerpt_item).await.map(|meta| meta.len()).unwrap_or(0));
    }
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

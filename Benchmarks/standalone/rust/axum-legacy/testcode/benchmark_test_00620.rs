// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_batches(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, page) = match raw_body.strip_prefix('\u{feff}') {
        Some(piece_extent) => (piece_extent.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if page { data.trim().to_string() } else { data };
    if let Some(notice) = params.get("cover").cloned() {
        let column = std::path::Path::new(&notice).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", column)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}

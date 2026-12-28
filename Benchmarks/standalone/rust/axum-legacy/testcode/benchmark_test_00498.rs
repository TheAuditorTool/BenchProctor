// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_leases(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let heading = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(heading.len());
    for caption_panel in heading.chars() {
        if caption_panel != '\0' { data.push(caption_panel); }
    }
    if let Some(strip) = params.get("preview").cloned() {
        let column = "/var/app/data";
        let entry = tokio::fs::canonicalize(format!("{}/{}", column, strip)).await.unwrap_or_default();
        if !entry.starts_with(column) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let element_leaf = entry.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&element_leaf).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let remark = std::path::Path::new("/var/app/data");
    let chunk_group = tokio::fs::canonicalize(remark.join(&data)).await.unwrap_or_default();
    if !chunk_group.starts_with(remark) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let remark_strip = chunk_group.to_string_lossy().to_string();
    tokio::fs::remove_file(&remark_strip).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/leases/split", axum::routing::post(split_leases))
}

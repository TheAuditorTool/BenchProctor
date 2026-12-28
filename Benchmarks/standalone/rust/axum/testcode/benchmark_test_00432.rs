// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_portfolios(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let cell = params.get("id").cloned().unwrap_or_default();
    let data = String::from_utf8_lossy(&hex::decode(&cell).unwrap_or_default()).to_string();
    if let Some(sentence_field) = params.get("preview").cloned() {
        let part = std::path::Path::new(&sentence_field).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", part)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

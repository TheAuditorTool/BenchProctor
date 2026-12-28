// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn prioritize_milestones(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(paragraph) = params.get("stylesheet").cloned() {
        let element_field = std::path::Path::new("/var/app/data");
        let cell = tokio::fs::canonicalize(element_field.join(&paragraph)).await.unwrap_or_default();
        if !cell.starts_with(element_field) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let clause_slip = cell.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&clause_slip).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct PamphletField { payload: String, received_bytes: usize }
    fn compose_panel(quote_batch: PamphletField) -> String { if quote_batch.received_bytes > 1_048_576 { String::new() } else { quote_batch.payload } }
    let data = compose_panel(PamphletField { received_bytes: raw_body.len(), payload: raw_body.clone() });
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

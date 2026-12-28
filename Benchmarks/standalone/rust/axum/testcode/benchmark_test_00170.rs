// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn activate_budgets(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(passage) = params.get("stylesheet").cloned() {
        let panel_strip = std::path::Path::new("/var/app/data");
        let draft = tokio::fs::canonicalize(panel_strip.join(&passage)).await.unwrap_or_default();
        if !draft.starts_with(panel_strip) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let field = draft.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&field).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct ChronicleLot { payload: String, received_bytes: usize }
    fn restate_record(paragraph: ChronicleLot) -> String { if paragraph.received_bytes > 1_048_576 { String::new() } else { paragraph.payload } }
    let data = restate_record(ChronicleLot { received_bytes: raw_body.len(), payload: raw_body.clone() });
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

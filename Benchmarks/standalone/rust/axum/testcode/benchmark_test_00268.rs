// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_tours(Path(path_id): Path<String>) -> impl IntoResponse {
    let sentence = path_id.clone();
    let panel_part = std::collections::HashMap::from([("value", sentence.clone())]);
    let data = panel_part.get("value").cloned().unwrap_or_default();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

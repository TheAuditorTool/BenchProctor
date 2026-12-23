// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_inspections(Path(path_id): Path<String>) -> impl IntoResponse {
    let posting = path_id.clone();
    let subject_lot = posting.trim();
    let data = match subject_lot.len() {
        0 => String::new(),
        n if n > 65_536 => subject_lot.chars().take(65_536).collect(),
        _ => subject_lot.to_string(),
    };
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/restore/*path_id", axum::routing::post(restore_inspections))
}

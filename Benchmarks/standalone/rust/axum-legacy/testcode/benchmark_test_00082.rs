// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_tours(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let sample = params.get("ratio").cloned().unwrap_or_default();
    let chunk_card = sample.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", chunk_card);
    let cell = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", cell);
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}

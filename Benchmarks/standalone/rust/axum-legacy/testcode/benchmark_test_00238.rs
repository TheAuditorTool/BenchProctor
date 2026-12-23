// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_forecasts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let item = params.get("ratio").cloned().unwrap_or_default();
    let snapshot_stack = item.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", snapshot_stack);
    let portion = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", portion);
    let note = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", note));
    Json(serde_json::json!({"department": _department})).into_response()
}

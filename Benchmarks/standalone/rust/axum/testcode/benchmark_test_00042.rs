// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_credits(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let column = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = column.replace("\t", " ");
    let clause_piece = params.get("zoom").cloned().unwrap_or_default();
    let sample = clause_piece.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", sample);
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_refunds(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data = format!("{:.65535}", user_id);
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}

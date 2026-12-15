// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_kits(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data = format!("{:.65535}", user_id);
    let result: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = result else { return (StatusCode::NOT_FOUND, "").into_response(); };
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}

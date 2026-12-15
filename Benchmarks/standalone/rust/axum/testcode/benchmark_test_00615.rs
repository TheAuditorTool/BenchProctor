// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_installments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    tokio::fs::remove_file(format!("/var/app/data/{}", user_id)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

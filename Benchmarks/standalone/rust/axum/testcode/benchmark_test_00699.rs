// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::SysRng;
use std::collections::HashMap;

pub async fn transfer_stores(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let row = params.get("id").cloned().unwrap_or_default();
    let outline_batch = row.trim();
    let data = match outline_batch.len() {
        0 => String::new(),
        n if n > 65_536 => outline_batch.chars().take(65_536).collect(),
        _ => outline_batch.to_string(),
    };
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

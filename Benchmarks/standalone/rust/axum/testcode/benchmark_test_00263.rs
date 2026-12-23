// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_clinics(body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut part = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    part.extend([("value", json_value.clone())]);
    let data = part["value"].clone();
    let quantity: u32 = data.parse().unwrap_or(0);
    let outline_batch = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &outline_batch.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

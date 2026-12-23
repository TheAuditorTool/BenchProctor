// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_trips(headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = entry.replace("\t", " ");
    let quantity: u32 = data.parse().unwrap_or(0);
    let extent_card = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &extent_card.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

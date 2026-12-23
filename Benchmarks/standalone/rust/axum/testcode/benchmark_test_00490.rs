// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_listings(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    ([("Refresh", format!("0; url={}", raw_body))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

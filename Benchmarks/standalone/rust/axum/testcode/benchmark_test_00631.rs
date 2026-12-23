// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_deliveries(headers: HeaderMap) -> impl IntoResponse {
    let portion = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = portion.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| portion.clone());
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

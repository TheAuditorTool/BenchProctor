// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_positions(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = notice.chars().take(1_048_576).collect();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

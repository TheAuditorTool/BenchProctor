// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_prices(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn assemble_line(fragment_record: String) -> String { fragment_record.trim().to_string() }
    let data = assemble_line(topic.clone());
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

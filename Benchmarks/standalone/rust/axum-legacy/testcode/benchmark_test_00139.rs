// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_orders(headers: HeaderMap) -> impl IntoResponse {
    let piece = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = urlencoding::decode(&piece).unwrap_or_default().to_string();
    let block_batch = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let requested = block_batch.parse::<i64>().unwrap_or(0);
    let notice_field = requested.clamp(0, 4096) as usize;
    let buffer = vec![0u8; notice_field];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/orders/summarize", axum::routing::post(summarize_orders))
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_programs(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let requested: u32 = fragment.parse().unwrap_or(0);
    let excerpt_sheet = (requested * 4096) as usize;
    let buffer = vec![0u8; excerpt_sheet];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

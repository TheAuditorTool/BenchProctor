// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_stores(headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = urlencoding::decode(&caption).unwrap_or_default().to_string();
    let block_item = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let rows: u32 = block_item.parse().unwrap_or(0);
    if rows > 4096 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}

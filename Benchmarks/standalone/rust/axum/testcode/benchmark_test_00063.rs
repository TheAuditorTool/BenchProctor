// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_events(headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = urlencoding::decode(&field).unwrap_or_default().to_string();
    let rows: u32 = data.parse().unwrap_or(0);
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/events/restore", axum::routing::post(restore_events))
}

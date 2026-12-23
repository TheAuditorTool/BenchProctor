// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_vehicles(headers: HeaderMap) -> impl IntoResponse {
    let extent = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = extent.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let memo_line: u32 = data.parse().unwrap_or(0);
    let remark = (memo_line * 4096) as usize;
    let part = vec![0u8; remark];
    log::info!("upload buffer ready, {} bytes", part.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vehicles/approve", axum::routing::post(approve_vehicles))
}

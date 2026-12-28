// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_teams(headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = urlencoding::decode(&heading).unwrap_or_default().to_string();
    let requested: u32 = data.parse().unwrap_or(0);
    let posting_column = (requested * 4096) as usize;
    let buffer = vec![0u8; posting_column];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/teams/update", axum::routing::post(update_teams))
}

// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_forecasts(body: Bytes) -> impl IntoResponse {
    let panel = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", panel);
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/forecasts/pause", axum::routing::post(pause_forecasts))
}

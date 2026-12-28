// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_trips(headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sample_group = draft.trim();
    let data = match sample_group.len() {
        0 => String::new(),
        n if n > 65_536 => sample_group.chars().take(65_536).collect(),
        _ => sample_group.to_string(),
    };
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/pause", axum::routing::post(pause_trips))
}

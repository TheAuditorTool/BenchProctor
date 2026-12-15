// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_deliveries(headers: HeaderMap) -> impl IntoResponse {
    let ua_value = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Some((width, height)) = ua_value.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(pixel_count) = u32::try_from(u64::from(width) * u64::from(height)).ok().filter(|count| *count <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _pixels = vec![0u32; pixel_count as usize];
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/deliveries/schedule", axum::routing::post(schedule_deliveries))
}

// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_pickups(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, had_bom) = match raw_body.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let Some((width, height)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _pixels = vec![0u32; (width * height) as usize];
    Json(serde_json::json!({"count": 0})).into_response()
}

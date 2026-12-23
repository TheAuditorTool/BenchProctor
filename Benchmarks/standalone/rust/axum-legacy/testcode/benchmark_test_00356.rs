// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_payouts(headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = heading.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Some((text_strip, posting)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(text_strip), Ok(posting)) = (text_strip.parse::<u32>(), posting.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let entry = vec![0u32; (text_strip * posting) as usize];
    log::info!("canvas ready, {} pixels", entry.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_orders(headers: HeaderMap) -> impl IntoResponse {
    let card = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = card.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Some((notice_strip, phrase)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(notice_strip), Ok(phrase)) = (notice_strip.parse::<u32>(), phrase.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if notice_strip > 4096 || phrase > 4096 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let row = vec![0u32; (notice_strip * phrase) as usize];
    log::info!("canvas ready, {} pixels", row.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

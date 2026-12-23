// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_teams(headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = phrase.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let snapshot_stack: u32 = data.parse().unwrap_or(0);
    let Some(posting) = snapshot_stack.checked_mul(4096).filter(|row| *row <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let entry = vec![0u8; posting as usize];
    log::info!("upload buffer ready, {} bytes", entry.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

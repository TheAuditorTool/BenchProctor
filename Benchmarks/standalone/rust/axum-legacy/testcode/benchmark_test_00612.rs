// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_kits(headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = phrase.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let excerpt_record: u32 = data.parse().unwrap_or(0);
    let card = (excerpt_record * 4096) as usize;
    let entry = vec![0u8; card];
    log::info!("upload buffer ready, {} bytes", entry.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

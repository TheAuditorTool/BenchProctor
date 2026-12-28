// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_menus(headers: HeaderMap) -> impl IntoResponse {
    let fragment_record = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let requested: u32 = fragment_record.parse().unwrap_or(0);
    let Some(topic_entry) = u32::try_from(u64::from(requested) * 4096).ok().filter(|note_column| *note_column <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let buffer = vec![0u8; topic_entry as usize];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

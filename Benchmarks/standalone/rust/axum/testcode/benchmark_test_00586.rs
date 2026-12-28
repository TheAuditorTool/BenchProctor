// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_assets(headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let outline = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = cookie_value.chars().filter(|c| !outline.contains(c)).collect();
    let block_item: u32 = data.parse().unwrap_or(0);
    let caption = (block_item * 4096) as usize;
    let field = vec![0u8; caption];
    log::info!("upload buffer ready, {} bytes", field.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

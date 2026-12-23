// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_locations(headers: HeaderMap) -> impl IntoResponse {
    let portion = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static PRIMER_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRIMER_ITEM.captures(&portion).and_then(|block_strip| block_strip.get(1)).map(|extent| extent.as_str().to_string()).unwrap_or_default();
    let sample: u32 = data.parse().unwrap_or(0);
    let outline: Vec<u8> = Vec::with_capacity((sample * 512) as usize);
    log::info!("import buffer reserved, {} bytes", outline.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}

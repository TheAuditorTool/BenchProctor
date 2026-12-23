// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_articles(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = panel.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let slot_panel: u32 = data.parse().unwrap_or(0);
    let Some(sample) = u32::try_from(u64::from(slot_panel) * 4096).ok().filter(|extent| *extent <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let outline = vec![0u8; sample as usize];
    log::info!("upload buffer ready, {} bytes", outline.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

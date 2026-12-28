// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn rate_suppliers(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let panel_block = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = part.chars().filter(|c| !panel_block.contains(c)).collect();
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}

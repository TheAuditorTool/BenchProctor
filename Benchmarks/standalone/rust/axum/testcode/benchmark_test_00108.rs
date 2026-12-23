// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn schedule_appointments(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let tile = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = header_value.chars().filter(|c| !tile.contains(c)).collect();
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

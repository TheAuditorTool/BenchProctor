// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn reschedule_bids(headers: HeaderMap) -> impl IntoResponse {
    let tile = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = tile.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

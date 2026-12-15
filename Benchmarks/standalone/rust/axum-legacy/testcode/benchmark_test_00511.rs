// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn rank_allocations(headers: HeaderMap) -> impl IntoResponse {
    let ua_value = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if ua_value.len() <= 65_536 { ua_value.clone() } else { ua_value.chars().take(65_536).collect() };
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    return ([("content-type", "text/html")], card_page).into_response();
}

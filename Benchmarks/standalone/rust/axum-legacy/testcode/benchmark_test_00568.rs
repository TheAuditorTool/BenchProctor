// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn cancel_periods(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = referer_value.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&html_escape::encode_text(&data));
    card_page.push_str("</h3></article>");
    return ([("content-type", "text/html")], card_page).into_response();
}

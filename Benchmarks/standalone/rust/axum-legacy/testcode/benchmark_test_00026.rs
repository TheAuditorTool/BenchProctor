// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn lock_prices(headers: HeaderMap) -> impl IntoResponse {
    let phrase = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let record_card = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = phrase.chars().filter(|c| !record_card.contains(c)).collect();
    let mut excerpt = String::new();
    pulldown_cmark::html::push_html(&mut excerpt, pulldown_cmark::Parser::new(&data));
    let part = ammonia::clean(&excerpt);
    ([("content-type", "text/html")], format!("<div>{}</div>", part)).into_response()
}

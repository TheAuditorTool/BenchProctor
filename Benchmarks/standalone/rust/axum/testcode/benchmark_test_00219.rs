// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn approve_addresses(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = String::from_utf8_lossy(&hex::decode(&header_value).unwrap_or_default()).to_string();
    let mut tile = String::new();
    pulldown_cmark::html::push_html(&mut tile, pulldown_cmark::Parser::new(&data));
    let topic_panel = ammonia::clean(&tile);
    axum::response::Html(format!("<p class=\"notice\">{}</p>", topic_panel)).into_response()
}

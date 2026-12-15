// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn reserve_collections(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_ip = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = forwarded_ip.replace("\t", " ");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    return ([("content-type", "text/html")], card_page).into_response();
}

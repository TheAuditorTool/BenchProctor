// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn confirm_courses(headers: HeaderMap) -> impl IntoResponse {
    let header_value = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = header_value.replace("\t", " ");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&html_escape::encode_text(&data));
    card_page.push_str("</h3></article>");
    return ([("content-type", "text/html")], card_page).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/courses/confirm", axum::routing::post(confirm_courses))
}

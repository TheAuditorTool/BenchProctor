// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn finalize_articles(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = tag_field.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    return ([("content-type", "text/html")], card_page).into_response();
}

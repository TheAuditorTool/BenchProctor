// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn publish_registrations(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let asked_title = params.get("title").cloned().unwrap_or_default();
    let mut field = String::new();
    pulldown_cmark::html::push_html(&mut field, pulldown_cmark::Parser::new(&asked_title));
    let subject_part = ammonia::clean(&field);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", subject_part));
    let block = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn collect_line(topic: String) -> String { topic.trim().to_string() }
    let data = collect_line(block.clone());
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&html_escape::encode_text(&data));
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn submit_warranties(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(strip.len());
    for ch in strip.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let asked_title = query.get("title").cloned().unwrap_or_default();
    let mut phrase_stack = String::new();
    pulldown_cmark::html::push_html(&mut phrase_stack, pulldown_cmark::Parser::new(&asked_title));
    let excerpt_entry = ammonia::clean(&phrase_stack);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", excerpt_entry));
    let encoded = html_escape::encode_text(&data).to_string();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

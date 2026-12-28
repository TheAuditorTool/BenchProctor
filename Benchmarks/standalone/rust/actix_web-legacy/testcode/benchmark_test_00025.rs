// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/contracts/reopen")]
pub async fn reopen_contracts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(strip.len());
    for ch in strip.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let asked_title = query.get("title").cloned().unwrap_or_default();
    let mut block_column = String::new();
    pulldown_cmark::html::push_html(&mut block_column, pulldown_cmark::Parser::new(&asked_title));
    let fragment = ammonia::clean(&block_column);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", fragment));
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&data);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

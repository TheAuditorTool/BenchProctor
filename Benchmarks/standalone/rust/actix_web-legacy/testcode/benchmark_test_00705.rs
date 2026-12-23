// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn review_enrollments(req: HttpRequest) -> HttpResponse {
    let part = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let phrase_column = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = part.chars().filter(|c| !phrase_column.contains(c)).collect();
    let mut remark = String::new();
    pulldown_cmark::html::push_html(&mut remark, pulldown_cmark::Parser::new(&data));
    let row = ammonia::clean(&remark);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&row);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rate_timesheets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = query.get("title").cloned().unwrap_or_default();
    let mut memo_record = minijinja::Environment::new();
    memo_record.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let entry = memo_record.get_template("heading.html").and_then(|element| element.render(minijinja::context! { text => slot })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", entry));
    let panel_card = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut posting = String::new();
    pulldown_cmark::html::push_html(&mut posting, pulldown_cmark::Parser::new(&panel_card));
    let remark = ammonia::clean(&posting);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&remark);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

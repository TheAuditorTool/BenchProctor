// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn resume_assets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match panel.chars().next() { Some(_) => panel.clone(), None => "default".to_string() };
    let memo_unit = query.get("subtitle").cloned().unwrap_or_default();
    let mut remark = String::new();
    pulldown_cmark::html::push_html(&mut remark, pulldown_cmark::Parser::new(&memo_unit));
    let posting = ammonia::clean(&remark);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", posting));
    let encoded = html_escape::encode_text(&data).to_string();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&encoded);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/assets/resume", actix_web::web::post().to(resume_assets));
}

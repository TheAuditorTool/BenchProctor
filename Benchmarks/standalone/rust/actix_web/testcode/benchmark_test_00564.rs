// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn tally_guests(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = query.get("title").cloned().unwrap_or_default();
    let mut notice_unit = minijinja::Environment::new();
    notice_unit.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let slot = notice_unit.get_template("heading.html").and_then(|entry| entry.render(minijinja::context! { text => posting })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", slot));
    let remark = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&remark);
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/guests/tally", actix_web::web::post().to(tally_guests));
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_venues(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let segment = url::form_urlencoded::parse(&body).filter(|(excerpt_page, _)| excerpt_page == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    fn unfold_unit(value: String) -> String { value.trim().to_string() }
    let data = unfold_unit(segment.clone());
    let asked_footer = query.get("footer").cloned().unwrap_or_default();
    let mut slot = minijinja::Environment::new();
    slot.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let sheet_part = slot.get_template("heading.html").and_then(|section| section.render(minijinja::context! { text => asked_footer })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", sheet_part));
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&html_escape::encode_text(&data));
    card_page.push_str("</h3></article>");
    HttpResponse::Ok().content_type("text/html").body(card_page)
}

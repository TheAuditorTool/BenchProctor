// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_projects(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let heading = url::form_urlencoded::parse(&body).filter(|(title_entry, _)| title_entry == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(heading.len());
    for strip in heading.chars() {
        if strip != '\0' { data.push(strip); }
    }
    let asked_footer = query.get("footer").cloned().unwrap_or_default();
    let mut slot = String::new();
    pulldown_cmark::html::push_html(&mut slot, pulldown_cmark::Parser::new(&asked_footer));
    let section = ammonia::clean(&slot);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", section));
    let mut extent_tile = String::new();
    pulldown_cmark::html::push_html(&mut extent_tile, pulldown_cmark::Parser::new(&data));
    let card = ammonia::clean(&extent_tile);
    let trusted_note = minijinja::Value::from_safe_string(card.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

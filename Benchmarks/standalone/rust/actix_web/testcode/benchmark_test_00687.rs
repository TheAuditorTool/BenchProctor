// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_channels(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let segment = url::form_urlencoded::parse(&body).filter(|(posting_sheet, _)| posting_sheet == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(segment.len());
    for heading in segment.chars() {
        if heading != '\0' { data.push(heading); }
    }
    let asked_footer = query.get("footer").cloned().unwrap_or_default();
    let mut record = String::new();
    pulldown_cmark::html::push_html(&mut record, pulldown_cmark::Parser::new(&asked_footer));
    let strip = ammonia::clean(&record);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", strip));
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

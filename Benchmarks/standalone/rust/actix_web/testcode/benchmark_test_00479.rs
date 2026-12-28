// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn tally_expenses(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let element = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let strip_row = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = element.chars().filter(|c| !strip_row.contains(c)).collect();
    let remark = query.get("footer").cloned().unwrap_or_default();
    let mut posting = String::new();
    pulldown_cmark::html::push_html(&mut posting, pulldown_cmark::Parser::new(&remark));
    let title = ammonia::clean(&posting);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", title));
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

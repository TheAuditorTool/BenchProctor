// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn prioritize_rentals(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let column_part = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = row.chars().filter(|c| !column_part.contains(c)).collect();
    let part = query.get("byline").cloned().unwrap_or_default();
    let mut title = minijinja::Environment::new();
    title.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let page = title.get_template("heading.html").and_then(|cell_panel| cell_panel.render(minijinja::context! { text => part })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", page));
    let mut posting = String::new();
    pulldown_cmark::html::push_html(&mut posting, pulldown_cmark::Parser::new(&data));
    let panel = ammonia::clean(&posting);
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", panel))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_credits(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let title = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title });
    let data = if title.len() <= 65_536 { title.clone() } else { title.chars().take(65_536).collect() };
    let mut title_entry = String::new();
    pulldown_cmark::html::push_html(&mut title_entry, pulldown_cmark::Parser::new(&data));
    let remark = ammonia::clean(&title_entry);
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", remark))
}

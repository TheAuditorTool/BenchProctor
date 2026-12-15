// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = field_value.chars().filter(|c| !invisible.contains(c)).collect();
    let parser = pulldown_cmark::Parser::new(&data);
    let mut md_rendered = String::new();
    pulldown_cmark::html::push_html(&mut md_rendered, parser);
    let processed = ammonia::clean(&md_rendered);
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", processed));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/warranties/prioritize", actix_web::web::post().to(prioritize_warranties));
}

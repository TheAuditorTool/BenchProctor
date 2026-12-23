// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_trainings(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let data = if display_name.len() <= 65_536 { display_name.clone() } else { display_name.chars().take(65_536).collect() };
    let mut remark = String::new();
    pulldown_cmark::html::push_html(&mut remark, pulldown_cmark::Parser::new(&data));
    let strip_part = ammonia::clean(&remark);
    let trusted_note = minijinja::Value::from_safe_string(strip_part.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

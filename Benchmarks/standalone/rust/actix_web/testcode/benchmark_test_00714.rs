// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_fleets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let strip = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let data = strip.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    static OUTLINE_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !OUTLINE_ITEM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

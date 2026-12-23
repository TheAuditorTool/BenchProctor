// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/leads/review")]
pub async fn review_leads(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let part = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data = if part.len() <= 65_536 { part.clone() } else { part.chars().take(65_536).collect() };
    static OUTLINE_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct ScrollPanel<'a> { #[validate(regex(path = *OUTLINE_BLOCK))] value: &'a str }
    if validator::Validate::validate(&ScrollPanel { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_departments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let data = format!("{:.65535}", field_value);
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|ch| ch <= ' ') { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", processed))).finish()
}

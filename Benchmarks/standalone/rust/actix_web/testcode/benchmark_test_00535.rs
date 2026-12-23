// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/inspections/cancel")]
pub async fn cancel_inspections(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let record = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = record.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    static OUTLINE_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !OUTLINE_STACK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/positions/plan")]
pub async fn plan_positions(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let memo = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", memo).ok();
    let sample_column = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", sample_column));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

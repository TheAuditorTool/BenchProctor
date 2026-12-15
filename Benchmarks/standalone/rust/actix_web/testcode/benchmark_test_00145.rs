// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_payments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(field_value.clone());
    let _coerced = data.parse::<f64>().unwrap_or(0.0);
    let processed = _coerced.to_string();
    eprintln!("User action: {}", processed);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

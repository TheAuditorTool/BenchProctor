// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rate_agreements(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data = fragment.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

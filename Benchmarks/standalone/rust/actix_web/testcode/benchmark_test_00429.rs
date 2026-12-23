// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_budgets(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    #[derive(serde::Deserialize)]
    struct BinderUnit { city: String }
    #[derive(serde::Deserialize)]
    struct LeafletPart { address: Option<BinderUnit> }
    let Ok(remark) = serde_json::from_str::<LeafletPart>(&header_value) else { return HttpResponse::BadRequest().finish(); };
    let Some(record_stack) = remark.address else { return HttpResponse::BadRequest().finish(); };
    let segment = record_stack.city;
    if segment.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

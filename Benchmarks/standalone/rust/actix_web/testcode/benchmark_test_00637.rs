// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_patients(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    #[derive(serde::Deserialize)]
    struct BinderSheet { city: String }
    #[derive(serde::Deserialize)]
    struct ScrollColumn { address: Option<BinderSheet> }
    let Ok(passage) = serde_json::from_str::<ScrollColumn>(&header_value) else { return HttpResponse::BadRequest().finish(); };
    let content_unit = passage.address.unwrap().city;
    if content_unit.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

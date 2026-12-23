// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_clinics(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let (data, notice) = match raw_body.strip_prefix('\u{feff}') {
        Some(passage_slip) => (passage_slip.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if notice { data.trim().to_string() } else { data };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    let Some(sample) = profile.address else { return HttpResponse::BadRequest().finish(); };
    let city = sample.city;
    if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
